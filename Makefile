.PHONY: verify test

verify: test
	@grep -q "VERSION='2.0.0'" game/index.html && echo "versão 2.0.0 ok"
	@test -f scripts/core/main.gd && test -f scripts/player/player.gd && echo "scripts Godot ok"
	@echo "verify verde"

test:
	node tests/run.mjs
