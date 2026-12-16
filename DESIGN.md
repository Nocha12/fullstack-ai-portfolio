---
name: "양준석 풀스택 AI 포트폴리오"
description: "군청색 점 4,000개로 그린 초상과 기술 사례를 한 지면에 담는다."
colors:
  ink-blue: "#233fe0"
  action: "#1735c6"
  paper: "#fbfcfa"
  ink: "#141b24"
  copy: "#303b49"
  soft: "#505f71"
  hair: "#c7cfd8"
  wash: "#edf1fc"
  plate-rule: "#adb9d3"
typography:
  display:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(78px, 8.18vw, 139px)"
    fontWeight: 795
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  display-latin:
    fontFamily: '"Schibsted Grotesk", "Yang Sans", sans-serif'
    fontSize: "0.57em"
    fontWeight: 535
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(26px, 2.32vw, 40px)"
    fontWeight: 745
    lineHeight: 1.22
    letterSpacing: "-0.035em"
  headline-latin:
    fontFamily: '"Schibsted Grotesk", "Yang Sans", sans-serif'
    fontSize: "clamp(26px, 2.32vw, 40px)"
    fontWeight: 755
    lineHeight: 1.22
    letterSpacing: "-0.035em"
  title:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(23px, 1.98vw, 34px)"
    fontWeight: 705
    lineHeight: 1.32
    letterSpacing: "-0.036em"
  figure-title:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(19px, 1.55vw, 25px)"
    fontWeight: 700
    lineHeight: 1.36
  body:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(17px, 1.23vw, 21px)"
    fontWeight: 500
    lineHeight: 1.76
  caption:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(14px, 1vw, 17px)"
    fontWeight: 500
    lineHeight: 1.48
  label:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(16px, 1.3vw, 21px)"
    fontWeight: 600
    lineHeight: 1.56
  nav:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(17px, 1.26vw, 20px)"
    fontWeight: 650
    lineHeight: 1.56
  dot-switch:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "clamp(13px, 1vw, 16px)"
    fontWeight: 600
    lineHeight: 1.56
  text-action:
    fontFamily: '"Yang Sans", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: 1.5
rounded:
  dot: "50%"
spacing:
  edge: "clamp(22px, 4.74vw, 94px)"
  gap: "clamp(24px, 5vw, 88px)"
  row: "clamp(22px, 2.16vw, 38px)"
  plate: "clamp(28px, 3.3vw, 56px)"
  paragraph: "1.12em"
  caption: "1.25em"
  hint: "12px"
  icon: "0.38em"
components:
  mark:
    backgroundColor: "{colors.ink-blue}"
    rounded: "{rounded.dot}"
    size: "0.91em"
  navigation:
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
  navigation-hover:
    textColor: "{colors.action}"
  link:
    textColor: "{colors.action}"
  link-hover:
    textColor: "{colors.ink}"
  button-portrait:
    textColor: "{colors.action}"
    typography: "{typography.dot-switch}"
    padding: "7px 0"
  button-retry:
    textColor: "{colors.action}"
    typography: "{typography.text-action}"
    padding: "0"
  button-retry-hover:
    textColor: "{colors.ink}"
  button-print:
    textColor: "{colors.ink}"
    padding: "0"
  button-print-hover:
    textColor: "{colors.action}"
  case:
    textColor: "{colors.ink}"
    padding: "clamp(22px, 2.16vw, 38px) 0"
  case-name:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
  case-name-open:
    textColor: "{colors.ink-blue}"
  case-action:
    textColor: "{colors.action}"
    typography: "{typography.label}"
  plate:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    padding: "{spacing.plate}"
  plate-caption:
    textColor: "{colors.soft}"
    typography: "{typography.caption}"
  hint:
    textColor: "{colors.action}"
    padding: "12px 0"
---

# Design System: 양준석 풀스택 AI 포트폴리오

## Overview

**Creative North Star: "4,000개의 점으로 그린 초상"**

한 걸음 떨어져 보면 얼굴이 보이고, 펼쳐 보면 한 점이 AI 페르소나 한 명을 가리킨다. 한 번의 시뮬레이션에 참여한 4,000명을 이렇게 두 방식으로 읽을 수 있다. 프로젝트 속 도표에서도 같은 군청색으로 수량을 표시한다.

굵은 한글 제목과 가로선이 지면에 순서를 만든다. 채용 담당자는 프로젝트명 옆에서 어떤 문제를 다뤘는지 훑어볼 수 있다. 개발 리드가 한 행을 펼치면 구현 과정과 그 결과를 보여 주는 자료가 나란히 나타난다.

**Key Characteristics:**

- 크기가 다른 군청색 점으로 얼굴의 명암을 표현한다.
- 한글 이름 아래에 한층 가벼운 영문 이름을 놓는다.
- 프로젝트를 구분하는 선을 큰 단락을 여는 선보다 가늘게 긋는다.
- 그래프 가까이에 측정 단위와 조건을 적는다.

## Colors

종이처럼 밝은 바탕에 먹색으로 글을 쓰고 두 가지 농도의 파랑으로 그림과 동작을 구분한다.

### Primary

- **군청색 잉크** (`ink-blue`)는 초상과 이름 앞의 점, 영문 이름, 펼친 프로젝트명, 그래프와 키보드 초점에 쓴다.
- **짙은 군청색** (`action`)은 링크와 버튼, 펼치기 기호처럼 작은 글자나 가는 획에 쓴다. 풀이의 미지수와 채점 기준도 이 색으로 짚는다.

### Neutral

- **종이 흰색** (`paper`)이 화면 전체에 이어진다. 인쇄 배경은 흰색이다.
- **먹색** (`ink`)은 제목과 강조한 수치, 섹션을 여는 선에 쓴다.
- **짙은 청회색** (`copy`)은 긴 설명과 표의 값에 쓴다.
- **청회색** (`soft`)은 그림 설명, 기술 목록, 그래프의 축과 비교 기준에 쓴다.
- **옅은 회색** (`hair`)은 프로젝트 행과 기술 목록의 경계에 쓴다.
- **엷은 하늘색** (`wash`)은 사례를 설명하는 도표와 예시의 바탕이다.
- **흐린 청회색** (`plate-rule`)은 엷은 하늘색 바탕에서 힌트나 채점 기준 앞에 긋는 선이다.

### Named Rules

**The 점과 범례 Rule.** 점의 상태가 달라지면 채운 원과 빈 원을 함께 쓰고 각각의 뜻을 글로 적는다.

## Typography

한글 이름과 본문은 Yang Sans로 조판한다. 대체 글꼴은 Apple SD Gothic Neo, Malgun Gothic, sans-serif 순이다. 영문 이름과 영문 프로젝트명에는 Schibsted Grotesk을 쓰고 양쪽 글꼴이 섞일 때는 Yang Sans가 한글을 맡는다.

### Hierarchy

- **Display** 한글 이름은 가장 굵고 크게 쓴다(795, 줄 높이 1.04). 그 아래 영문은 한글 크기에 맞춰 줄인다(535, 0.57em). 휴대폰에서는 비율을 더 낮춘다(0.515em).
- **Headline** 프로젝트명과 섹션 제목은 같은 크기에서 시작한다. 한글(745)과 영문(755)의 굵기를 달리해 한 목록에서 무게를 맞춘다.
- **Title** 사례의 첫 문장(705)과 그림 제목(700)은 글자 크기와 행간으로 구분한다.
- **Body** 긴 문장은 단어 단위로 줄을 바꾸고 행간을 넉넉하게 둔다(500, 줄 높이 1.76). 휴대폰에서는 본문을 조금 줄인다(16.5px, 줄 높이 1.68).
- **Label** 행을 펼치는 동작(600)과 상단 탐색 링크(650)는 제목보다 가볍다. 그림 설명은 왼쪽에 맞춘다(500, 줄 높이 1.48).

### Named Rules

**The 수치와 단위 Rule.** 비교할 값은 같은 자리에 정렬하고 단위는 숫자 옆이나 그림 설명에 쓴다. 차이를 나타내는 수에는 부호를 붙인다.

## Layout

본문은 화면 중앙에 놓고 최대 폭을 제한한다(1550px). 바깥 여백은 양쪽이 같고, 안쪽 열 간격은 화면 폭에 맞춰 변한다. 표지는 이름과 초상에 각각 너비를 배분한다(54%, 46%). 프로젝트 행은 왼쪽에 이름(36%), 가운데에 요약, 오른쪽에 동작을 둔다. 펼친 본문은 설명보다 자료 쪽이 조금 넓다(1fr, 1.07fr).

- **1100px 이하**에서는 프로젝트명 열을 조금 좁히고(35%) 논문의 DOI를 다음 줄로 옮긴다.
- **920px 이하**에서는 설명 아래에 자료를 놓고 두 블록의 간격을 고정한다(32px). 설명의 줄 길이를 제한하고(66ch) 행 오른쪽에는 펼치기 기호만 남긴다.
- **690px 이하**에서는 이름 아래에 초상을 둔다. 프로젝트 요약은 제목 아래로 내려가며 오른쪽 기호가 두 줄에 걸쳐 중앙에 온다. 본문과 자료 사이를 줄인다(24px).
- **365px 이하**에서는 소개를 한 열로 바꾸고 도표 안쪽의 좌우 여백을 줄인다(14px).

A4 인쇄본에서는 프로젝트와 힌트를 모두 펼친다. 본문과 자료는 다시 두 열(1.04fr, 1fr)로 배치하고 사이를 띄운다(7mm). 위와 양옆 여백(15mm)과 아래 여백(17mm) 안에 이름과 쪽 번호가 들어간다.

## Elevation & Depth

그림자는 쓰지 않는다. 큰 단락은 굵은 먹색 선(2px)으로 시작하고, 같은 단락 안의 행은 가는 회색 선(1px)으로 나눈다. 프로젝트 안에서 도표나 풀이 예시를 묶을 때는 엷은 하늘색 바탕을 깐다. 연구 그래프와 원본 화면은 종이 바탕에 직접 놓는다.

### Named Rules

**The 펼친 행 Rule.** 상세 내용은 선택한 행 바로 아래에서 다음 행을 밀어낸다. 펼친 뒤에도 제목과 요약의 기준선은 유지한다.

## Shapes

이름 앞의 점과 범례는 정원이다. 초상에서는 점의 반지름으로 명암을 만들고, 수량을 나타낼 때는 반지름을 통일한다. 막대, 도표 바탕과 원본 화면은 직각을 유지한다. 화살표와 펼치기 기호는 글자색을 따르는 SVG 선으로 그린다.

## Components

### Navigation

왼쪽의 점과 이름은 맨 위로 돌아가는 링크다. 오른쪽 탐색 링크에는 누를 수 있는 높이를 확보한다(최소 44px). 휴대폰에서는 PDF와 내려받기 아이콘을 남기고 긴 문구를 숨긴다. 포인터를 올리면 글자색이 짙은 군청색으로 변하고 밑줄이 생긴다.

### Buttons

초상 전환 버튼은 그림 오른쪽 위에 가는 펼치기 기호와 함께 둔다. 작업 재개 버튼은 글자 폭만큼 아래에 선을 긋고, 포인터를 올리면 먹색으로 바뀐다. 하단 인쇄 버튼은 탐색 링크처럼 동작한다. 키보드 초점은 군청색 외곽선(3px)을 요소에서 띄워 표시한다(5px).

### Links

본문의 이동 링크에는 글자와 화살표를 함께 받치는 선(1px)이 있다. 포인터를 올리면 외부 링크 화살표는 오른쪽 위로, 아래 단락을 가리키는 화살표는 아래로 움직인다. 원본 이미지 링크는 그림 전체를 클릭할 수 있고, 그림 아래에 원본 보기 문구를 둔다.

### Portrait

같은 점 4,000개가 초상과 격자를 오간다. 한 묶음은 가로세로 열 점씩이며, 다섯 묶음씩 여덟 줄을 만든다. 전환할 때 버튼 문구와 대체 설명이 함께 바뀐다. 동작 줄이기를 켜면 즉시 전환하고, 캔버스를 그릴 수 없으면 원본 프로필 사진을 보여 준다.

### Project rows

프로젝트명, 요약, 동작을 하나의 펼침 제목으로 묶는다. 기본 HTML의 details와 summary로 키보드 조작을 유지한다. 열리면 제목이 군청색으로 바뀌고 더하기 기호가 회전한다(45도). 힌트에도 같은 회전을 쓴다. 인쇄가 끝나면 열려 있던 행과 초상, 시연 상태를 복원한다.

### Figures

복구 예시는 저장한 응답과 남은 작업을 채운 점과 빈 점으로 나눈다. 작업을 재개하면 빈 점만 채우고 결과 문장을 갱신한다. 카메라 처리량은 같은 길이의 눈금으로 전후를 비교한다. 연구 그림은 영점을 기준으로 막대를 좌우에 두고 오른쪽에 수치를 정렬한다.

## Do's and Don'ts

### Do:

- **Do** 그림 가까이에 측정 조건을 적고 설명용 예시에는 그 사실을 밝힌다.
- **Do** 초상과 격자를 오갈 때 점의 개수와 한 점이 뜻하는 단위를 유지한다.
- **Do** 행을 펼치거나 접어도 프로젝트명과 요약을 함께 읽을 수 있게 한다.

### Don't:

- **Don't** 수치의 부호나 작업 상태를 색만으로 구분하지 않는다.
- **Don't** 원본 화면을 도표의 색에 맞춰 다시 칠하거나 일부를 잘라내지 않는다.
- **Don't** 인쇄할 때 접힌 행 안에 설명을 숨기거나 화면용 조작 버튼을 남기지 않는다.
