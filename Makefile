.PHONY: doctor validate test status security operator-board

doctor:
	python tools/harness_cli.py doctor

validate:
	python tools/harness_cli.py validate --write-report

test:
	python -m unittest discover -s tests -p 'test_*.py'

status:
	python tools/harness_cli.py status

security:
	python tools/harness_cli.py security-review --path . --write-report

operator-board:
	python tools/harness_cli.py operator-board
