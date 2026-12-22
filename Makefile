.PHONY: verify test

verify: test
	@grep -q "VERSION='3.1.0'" game/index.html && echo "versão 3.1.0 ok"
	@test -f scripts/core/main.gd && test -f scripts/player/player.gd && echo "scripts Godot ok"
	@echo "verify verde"

test:
	node tests/run.mjs
	node tests/trio.mjs
	node tests/release.mjs
