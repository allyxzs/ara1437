.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1437 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1437 demo
grafico:
	./bin/ara1437 grafico assets/grafico.svg
serve:
	./bin/ara1437 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1437 grafico /tmp/ara1437-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1437-grafico-check.svg
	./bin/ara1437 demo > /dev/null
	./bin/ara1437 atlas exemplo/galaxias.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
