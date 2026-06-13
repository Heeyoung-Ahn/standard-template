---
solution_id: 20260612-222832-browser-fallback-evidence-must-not-become-false-pass
title: 'Browser fallback evidence must not become false pass'
created: 2026-06-12T22:28:32Z
tags: ['PVH-PKT-004', 'browser-evidence', 'false-pass', 'redaction']
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: Browser fallback evidence must not become false pass

**Date:** 2026-06-12  
**Tags:** PVH-PKT-004, browser-evidence, false-pass, redaction  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

PVH-PKT-004 added policy-bound DOM/session browser evidence fallback. Screenshot-required UI closeout remains hold/block when only DOM/session evidence exists, while policy-approved DOM/session evidence can be conditional_pass. Browser tooling failures are classified separately from product failures.

## Symptoms

Codex Browser could verify DOM/session state, but screenshot export timeout made strict closeout ambiguous and tempted operators to label fallback evidence as pass.

## Root cause

Browser evidence status previously conflated product verification, artifact sufficiency, and evidence tooling failure. The manifest schema did not represent conditional pass, blocked environment, agent error, bounded fallback evidence, or policy sufficiency.

## Failed attempts

TBD

## Solution

Add browser evidence states and policy metadata, bounded/redacted fallback excerpts, strict audit classification, and packet-preflight nextAction diagnostics. Keep screenshot-required policy as default and allow DOM/session conditional_pass only when policy declares it sufficient.

## Verification

node --test .harness/test/v2-8-browser-evidence.test.js; related browser/preflight/runtime tests; npm.cmd run docs:commands:check; npm.cmd test; npm.cmd run harness:payload-boundary; python tools/harness_cli.py validate

## Prevention

Any future browser fallback must store sanitized bounded evidence, distinguish tooling failure from product failure, and prove strict-policy sufficiency with RED/GREEN tests before closeout semantics change.

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
