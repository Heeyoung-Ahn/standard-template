---
solution_id: 20260612-214550-node-sqlite-warning-normalization-for-cli-stderr-tests
title: 'Node SQLite warning normalization for CLI stderr tests'
created: 2026-06-12T21:45:50Z
tags: ['PVH-PKT-001', 'node24', 'stderr', 'cli-tests']
authority: supporting_learning_only
promotion_status: note_only
---
# Solution Memory: Node SQLite warning normalization for CLI stderr tests

**Date:** 2026-06-12  
**Tags:** PVH-PKT-001, node24, stderr, cli-tests  
**Authority:** Supporting learning only; not an approved requirement.

## Summary

PVH-PKT-001 fixed nondeterministic Node 24 SQLite ExperimentalWarning stderr failures by using exact test-only normalization and a negative stderr preservation test.

## Symptoms

Node 24 emits SQLite ExperimentalWarning with process-specific PID in stderr, causing CLI contract tests that compare stderr or expect empty stderr to fail in fresh payload tests.

## Root cause

Tests compared raw child-process stderr even though the known Node SQLite ExperimentalWarning is runtime noise and includes nondeterministic process IDs.

## Failed attempts

TBD

## Solution

Use a test-only helper that removes only the exact SQLite ExperimentalWarning block, then assert normalized stderr. Add a regression test proving unrelated stderr remains visible.

## Verification

npm.cmd test passed 381/381 in final-artifacts/standard-harness and fresh copy; targeted cli-stderr helper tests passed; non-warning stderr preservation test passed.

## Prevention

When normalizing runtime warnings, keep the matcher exact and add a negative test for unrelated stderr so real command failures cannot be hidden.

## Promotion rule

Do not promote this memory into a rule unless repeated, verified, and approved.
