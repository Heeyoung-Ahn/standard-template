# Requirements

> AUTHORITATIVE. Governance requirements SSOT. Edit only through an approved packet.

## Status
- Draft

## Summary
이 문서는 `PLN-00_DEEP_INTERVIEW.md`와 `PLN-01_REQUIREMENTS_FREEZE.md`를 거쳐 정리된 현재 프로젝트 요구사항 정본이다.
generic harness 운영 설명이나 작성 방법론은 별도 guide/manual에 두고, 이 문서에는 현재 프로젝트 기준선만 남긴다.

## Authoring Trigger
- 이 문서를 처음 작성하거나 크게 리베이스할 때는 `reference/manuals/REQUIREMENTS_AUTHORING_GUIDE.md`를 함께 읽는다.
- 일반적인 requirements 참조 read에서는 authoring guide를 기본 입력으로 읽지 않는다.

## Starter Health Customization Boundary
- Preserve this section and reusable starter-health guidance when customizing a copied starter.
- Preserve initializer-required reusable sections such as `## Summary`, `## Authoring Trigger`, approval boundary, open questions, and deferred items unless a packet decision explicitly changes the template contract.
- Safe to customize: project goal, users and roles, active profiles, scope, workflows, functional/data requirements, and product-specific approval details.
- Do not replace reusable requirements structure with product-only prose; put product-only content inside the existing sections or cite an approved project packet.
- If a copied starter must remove or rename a reusable section, record the packet decision, expected validator/test impact, and replacement section before applying the change.

## Project Goal

### 사용자 목표
- [최종사용자가 빠르게 읽고 판단해야 하는 문제를 적는다]

### 운영 목표
- [운영자와 AI가 어떤 상태를 빠르게 복원하고 통제해야 하는지 적는다]

### 승인 목표
- [어떤 기준까지 닫혀야 첫 구현 lane을 열 수 있는지 적는다]

## Users And Roles
- 주요 사용자:
- 주요 운영자:
- 승인 책임자:

## Active Profile Selection
- [활성화할 optional profile이 있으면 적는다. 없으면 none]

## In Scope
- [이번 기준선에서 반드시 들어가는 화면, workflow, data, integration, operation requirement]

## Out Of Scope
- [이번 기준선에서 제외하거나 나중으로 미루는 항목]

## Core Workflows
- [핵심 workflow 1]
- [핵심 workflow 2]
- [핵심 workflow 3]

## Functional And Data Requirements
- 화면 / surface:
- 데이터 / entity:
- 권한 / 승인 규칙:
- 외부 연동 / authoritative source:
- 테스트 / 검증 expectation:
- 배포 / 운영 제약:

## Approval Boundary
- requirements freeze 승인:
- architecture / implementation / UI sync 시작 조건:
- `Ready For Code` 전 필수 확인:
- user-facing / data-impact / deploy-cutover 관련 추가 human sync:

## Open Questions
- [구현 전 반드시 닫아야 하는 질문]

## Deferred Items
- [지금 닫지 못하는 항목과 owner / follow-up timing / temporary rule]
