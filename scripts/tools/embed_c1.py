"""Validate C1 raw assets and rebuild the embedded data block (Python + Pillow, dev only)."""
import base64
import json
from pathlib import Path
from PIL import Image

ROOT=Path(__file__).resolve().parents[2]
ASSETS=ROOT/'assets/trio/c1'
HTML=ROOT/'game/index.html'
START='/* C1_DATA_BEGIN */'
END='/* C1_DATA_END */'
IDS=('joyce','matheus','lavinia')
ANIMS=('idle','walk','run')

def require(condition, message):
    if not condition:
        raise ValueError(message)

def data_url(path):
    return 'data:image/png;base64,'+base64.b64encode(path.read_bytes()).decode('ascii')

def union(boxes):
    return [min(b[0] for b in boxes),min(b[1] for b in boxes),max(b[2] for b in boxes),max(b[3] for b in boxes)]

def open_png(path):
    im=Image.open(path)
    require(im.format=='PNG' and im.mode=='RGBA', f'Expected RGBA PNG: {path}')
    im.load()
    return im

def checked_crop(im, x, y, w, h, label):
    require(all(type(n) is int for n in (x,y,w,h)) and w>0 and h>0 and x>=0 and y>=0 and x+w<=im.width and y+h<=im.height, f'Out of range: {label}')
    frame=im.crop((x,y,x+w,y+h))
    bbox=frame.getchannel('A').getbbox()
    require(bbox is not None, f'Empty frame: {label}')
    return frame,bbox

def build():
    manifest=json.loads((ASSETS/'sprites_manifest.json').read_text())
    w,h=manifest['tile_w'],manifest['tile_h']
    pw,ph=manifest['portrait_w'],manifest['portrait_h']
    require(all(type(n) is int and n>0 for n in (w,h,pw,ph)), 'Invalid frame dimensions')
    dirs=manifest['directions']; expressions=manifest['expressions']
    require(len(dirs)==4 and set(dirs)=={'down','up','left','right'}, 'Invalid directions')
    require(len(set(expressions))==len(expressions) and 'neutral' in expressions, 'Invalid expressions')
    require(set(manifest['characters'])==set(IDS),'Invalid character IDs')
    require(set(manifest['animations'])==set(ANIMS),'Invalid animation names')
    assets={}
    for id in IDS:
        char=manifest['characters'][id]
        movement=ASSETS/char['movement_sheet']
        portraits=ASSETS/char['portrait_sheet']
        im=open_png(movement)
        bounds=[]
        for anim in ANIMS:
            a=char['animations'][anim];count=manifest['animations'][anim]
            require(type(count) is int and count>0 and a['frames']==count and a['frame_w']==w, f'Invalid count: {id}/{anim}')
            require(set(a['dirs'])==set(dirs), f'Missing directions: {id}/{anim}')
            for direction in dirs:
                frames=[]
                for fi in range(count):
                    frame,bbox=checked_crop(im,a['dirs'][direction]['x_offset']+fi*w,a['y'],w,h,f'{id}/{anim}/{direction}/{fi}')
                    frames.append(frame.tobytes());bounds.append(bbox)
                print(f'{id:8} {anim:4} {direction:5}: {len(frames)} frames, {len(set(frames))} distinct')
        visible=union(bounds)
        port=open_png(portraits)
        require(port.width%pw==0 and port.height%ph==0,'Portrait dimensions not divisible by cell size')
        columns=port.width//pw
        require(columns*(port.height//ph)>=len(expressions),'Missing portrait cells')
        boxes=[];faces=[]
        for i,expr in enumerate(expressions):
            frame,bbox=checked_crop(port,i%columns*pw,i//columns*ph,pw,ph,f'{id}/portrait/{expr}')
            boxes.append(bbox);faces.append(frame.tobytes())
        left,top,right,bottom=union(boxes)
        size=min(pw,ph,((max(right-left,bottom-top)+7)//4)*4)
        vx=max(0,min(pw-size,(left+right-size)//2))
        vy=max(0,min(ph-size,(top+bottom-size)//2))
        require(left>=vx and top>=vy and right<=vx+size and bottom<=vy+size,'Portrait view crops visible content')
        print(f'{id:8} portraits: {len(faces)} cells, {len(set(faces))} distinct; movement alpha bounds {visible}')
        assets[id]={
            'movement':data_url(movement),'portrait':data_url(portraits),
            'movementSize':list(im.size),'portraitSize':list(port.size),
            'footY':visible[3],'logicalHeight':max(32,visible[3]-visible[1]),
            'portraitCols':columns,'portraitView':[vx,vy,size,size],
        }
    return {'manifest':manifest,'assets':assets}

if __name__=='__main__':
    html=HTML.read_text(encoding='utf-8')
    require(html.count(START)==1 and html.count(END)==1,'C1 markers missing or duplicated; no changes')
    data=build()
    start=html.index(START)+len(START);end=html.index(END,start)
    output=html[:start]+'\nconst C1_DATA='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n'+html[end:]
    start=output.index('const B2_SHEETS=')+len('const B2_SHEETS=')
    end=output.index(';\nconst B2_DIRECTIONS=',start)
    bank=json.loads(output[start:end])
    for id in IDS:
        for name,n in [('sit',4),('phone',4),('wave',6)]:
            path=ASSETS/'actions'/f'{id}_{name}.png'
            image=open_png(path)
            require(image.size==(16*n,16), 'Invalid action dimensions')
            for i in range(n):
                checked_crop(image,i*16,0,16,16,f'{id}/{name}/{i}')
            bank[id][name]=data_url(path)
    output=output[:start]+json.dumps(bank,separators=(',',':'))+output[end:]
    HTML.write_text(output,encoding='utf-8')
    print('Movement, portraits and actions rebuilt.')
