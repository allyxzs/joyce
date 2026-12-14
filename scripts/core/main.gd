extends Node2D
## JOYCE — cena principal (esqueleto Godot 4.x).
##
## A versão jogável completa é a vertical slice em game/index.html
## (Canvas 2D, offline, sem dependências). Este projeto Godot é a
## estrutura-alvo da migração modular: por enquanto desenha o pátio
## de forma procedural e move a Joyce com as ações de project.godot.

const TILE := 32
const MAP_W := 20
const MAP_H := 12


func _ready() -> void:
	queue_redraw()


func _draw() -> void:
	# Grama do pátio
	draw_rect(Rect2(0, 0, MAP_W * TILE, MAP_H * TILE), Color("#69b04b"))
	# Calçada
	draw_rect(Rect2(0, 2 * TILE, MAP_W * TILE, TILE), Color("#c9b28a"))
	# Fachada da escola
	draw_rect(Rect2(5 * TILE, 4 * TILE, 10 * TILE, 4 * TILE), Color("#d9c4a3"))
	draw_rect(Rect2(5 * TILE, 4 * TILE, 10 * TILE, 6), Color("#8a5a4a"))
	# Janelas
	for i in range(6):
		var x := (5.6 + i * 1.5) * TILE
		draw_rect(Rect2(x, 5 * TILE, 20, 24), Color("#a8d8e8"))
	# Porta de entrada
	draw_rect(Rect2(9.5 * TILE, 7 * TILE, TILE, TILE), Color("#6b4b3a"))
	# Quadra
	draw_rect(Rect2(2 * TILE, 9 * TILE, 6 * TILE, 2 * TILE), Color("#4d9e62"))
