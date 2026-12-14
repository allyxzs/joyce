extends CharacterBody2D
## Joyce — movimento 4 direções (WASD/setas, Shift corre).
## Desenho procedural simples enquanto os sprites não migram do HTML.

const SPEED := 90.0
const SPEED_RUN := 150.0

var facing := Vector2.DOWN


func _physics_process(_delta: float) -> void:
	var dir := Input.get_vector("move_left", "move_right", "move_up", "move_down")
	var speed := SPEED_RUN if Input.is_action_pressed("run") else SPEED
	velocity = dir * speed
	if dir != Vector2.ZERO:
		facing = dir
		queue_redraw()
	move_and_slide()


func _draw() -> void:
	# Sombra
	draw_ellipse(Vector2(0, 10), 10.0, 4.0, Color(0, 0, 0, 0.25))
	# Cabelo castanho volumoso
	draw_rect(Rect2(-8, -26, 16, 22), Color("#2e1c13"))
	# Rosto
	draw_rect(Rect2(-5, -22, 10, 10), Color("#a26a41"))
	# Moletom branco com detalhe laranja
	draw_rect(Rect2(-7, -12, 14, 12), Color("#ffffff"))
	draw_rect(Rect2(-7, -4, 14, 3), Color("#e07b2a"))
	# Calça cargo escura
	draw_rect(Rect2(-6, 0, 5, 9), Color("#3a3a44"))
	draw_rect(Rect2(1, 0, 5, 9), Color("#3a3a44"))
	# Tênis com detalhe azul
	draw_rect(Rect2(-6, 9, 5, 3), Color("#7ec4e8"))
	draw_rect(Rect2(1, 9, 5, 3), Color("#7ec4e8"))


func draw_ellipse(center: Vector2, rx: float, ry: float, color: Color) -> void:
	var points := PackedVector2Array()
	for i in range(24):
		var a := TAU * float(i) / 24.0
		points.append(center + Vector2(cos(a) * rx, sin(a) * ry))
	draw_colored_polygon(points, color)
