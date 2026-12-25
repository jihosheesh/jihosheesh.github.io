// CNN 이미지 분류 상세 내용. 코드와 그래프는 제출한 노트북을 열어 캡처했고, 숫자와 가설, 해석은 제출한 노트북과 보고서 기준입니다.
import cover from "./assets/cnn-cover.webp";
import samples from "./assets/cnn-samples.webp";
import codeBase from "./assets/cnn-code-base.webp";
import codeRelu from "./assets/cnn-code-relu.webp";
import codePool from "./assets/cnn-code-pool.webp";
import codeAdam from "./assets/cnn-code-adam.webp";
import runBase from "./assets/cnn-run-base.webp";
import runRelu from "./assets/cnn-run-relu.webp";
import runPool from "./assets/cnn-run-pool.webp";
import runAdam from "./assets/cnn-run-adam.webp";
import sumBase from "./assets/cnn-sum-base.webp";
import sumPool from "./assets/cnn-sum-pool.webp";

export const cnn = {
  id: "cnn",
  main: true,
  short: "딥러닝",
  title: "CNN 이미지 분류",
  line: "의류 이미지 10종을 분류하는 CNN 모델 설계와 성능 개선",
  kind: "SKALA 딥러닝 과정",
  why: "가장 단순한 CNN에서 시작해, 가설을 세우고 한 번에 하나씩 바꾸며 정확도와 과적합의 변화를 확인한 프로젝트입니다.",
  brief: [
    ["과제", "의류 이미지 10종을 분류하는 CNN을 **가설, 실험, 해석 순서로 개선**하는 프로젝트입니다."],
    ["문제", "기준 모델은 Train과 Test 정확도가 비슷한데도 **76% 수준에서 정체**되는 과소적합 상태였습니다."],
    ["해결", "활성화 함수, 풀링, 옵티마이저를 **하나씩 바꿔 비교**하고, ReLU와 Adam을 적용해 Test 정확도를 **85.6%**로 높였습니다."],
  ],
  period: "2026.08.07",
  team: "팀 프로젝트 (2인)",
  role: "모델 구조 설계, 가설 수립, 실험 결과 분석",
  stack: ["Python", "TensorFlow", "Keras", "NumPy", "Matplotlib"],
  wide: cover,
  wideAlt: "모델 네 개의 손실과 정확도 곡선을 비교한 Jupyter 노트북 화면",
  // 에디터 카드의 표지 아래에 보일 실제 화면
  screens: [[codeRelu, "활성화 함수를 ReLU로 바꾼 실험 1 코드"], [codeAdam, "옵티마이저를 Adam으로 바꾼 실험 3 코드"]],
  // 에디터 카드의 이미지 옆에 보일 구현 기능
  does: [
    ["활성화 함수, 풀링, 옵티마이저 비교 실험", ["Sigmoid를 ReLU로, SGD를 Adam으로 바꾸고 MaxPooling 층 추가", "가설을 먼저 세우고 한 번에 한 가지만 변경"]],
    ["학습 곡선을 활용한 과소적합, 과적합 진단", ["모델별 Train, Test의 손실과 정확도를 한 그래프로 비교", "가설과 다른 결과가 나온 원인을 모델 구조에서 분석"]],
    ["의류 이미지 10종 확인 및 전처리", ["종류별 이미지 수를 확인하고 픽셀 값을 0~1로 정규화"]],
  ],
  top: ["base", "relu", "pool", "adam", "compare", "overfit"],
  stats: [["76.3% → 85.6%", "Test 정확도"], ["4개", "비교한 모델"], ["7,500장", "학습과 평가 이미지"]],
  phases: [
    ["기준 모델", "데이터 확인과 문제 진단"],
    ["개선 실험", "가설을 먼저 세우고 한 번에 한 가지만 변경"],
    ["결과 분석", "정확도와 과적합을 함께 비교"],
  ],
  parts: [
    {
      id: "data", phase: "기준 모델", key: true, title: "데이터 확인과 전처리",
      point: "10개 종류가 **고르게 들어 있는지 확인**한 뒤 학습에 사용했습니다.",
      aside: {
        image: [samples, "학습 데이터 9장", "가방, 운동화, 코트, 바지, 티셔츠의 흑백 이미지 9장", "575 / 594"],
        items: [
          ["데이터", "Fashion-MNIST의 28×28 흑백 의류 이미지입니다. 전체 70,000장에서 학습 6,000장과 평가 1,500장을 무작위로 뽑았습니다."],
          ["분포", "종류별로 550~627장이 들어 있어 한쪽으로 치우치지 않았습니다."],
          ["전처리", "0~255 값을 0~1로 정규화하고, CNN 입력에 맞게 (28, 28, 1) 형태로 바꿨습니다."],
          ["학습 조건", "모든 모델을 15 Epoch, 배치 크기 64로 똑같이 학습했습니다."],
        ],
      },
    },
    {
      id: "base", phase: "기준 모델", key: true, split: true, title: "기준 모델 학습과 문제 진단",
      point: "정확도가 76%에서 정체된 원인을 과적합이 아닌 **과소적합**으로 판단했습니다.",
      rows: [
        ["구조", "합성곱 층 1개(필터 8개)와 출력층만 있는 **가장 단순한 CNN**입니다. 활성화 함수는 Sigmoid, 옵티마이저는 SGD를 사용했습니다."],
        ["결과", "Train 75.6%, Test 76.3%였고, **Epoch 8 이후 개선 폭이 줄었습니다.**"],
        ["진단", "두 정확도의 차이가 0.7%p뿐이라 과적합은 아니었습니다. **얕은 구조와 적은 필터, Sigmoid의 기울기 소실** 때문에 이미지의 세부 특징을 충분히 학습하지 못한 것으로 보았습니다."],
        ["목표", "모델의 학습 능력부터 끌어올리기로 하고 활성화 함수, 풀링, 옵티마이저 순서로 실험했습니다."],
      ],
      images: [
        [codeBase, "기준 모델 코드", "합성곱 층 1개와 Sigmoid, SGD를 사용한 기준 모델의 Keras 코드", "1625 / 755"],
        [runBase, "기준 모델의 손실과 정확도", "기준 모델의 Epoch별 Train, Test 손실과 정확도 곡선. 최종 Train 0.756, Test 0.763", "1800 / 687"],
      ],
    },
    {
      id: "relu", phase: "개선 실험", key: true, split: true, title: "실험 1. Sigmoid를 ReLU로 변경",
      point: "기울기 소실을 줄여 Test 정확도를 **76.3%에서 79.9%로** 높였습니다.",
      rows: [
        ["가설", "Sigmoid는 입력값이 크거나 작을 때 기울기가 매우 작아집니다. **양수 구간에서 기울기를 유지하는 ReLU**를 쓰면 학습이 더 원활해질 것으로 예상했습니다."],
        ["변경", "활성화 함수만 ReLU로 바꾸고 필터 수, 커널 크기, 옵티마이저는 그대로 유지했습니다."],
        ["결과", "Train 81.2%, Test 79.9%로 모두 올랐습니다."],
        ["해석", "**가설과 일치했습니다.** Train과 Test의 차이가 1.2%p 생겼지만 Test 정확도도 함께 올라, 심각한 과적합은 아니라고 판단했습니다."],
      ],
      images: [
        [codeRelu, "실험 1 코드", "합성곱 층의 활성화 함수를 ReLU로 바꾼 Keras 코드", "1625 / 845"],
        [runRelu, "기준 모델과 실험 1(Improved_v1) 비교", "기준 모델과 실험 1의 손실과 정확도 곡선. 실험 1의 최종 Train 0.812, Test 0.799", "1800 / 687"],
      ],
    },
    {
      id: "pool", phase: "개선 실험", key: true, split: true, title: "실험 2. MaxPooling 추가",
      point: "가설과 반대로 Test 정확도가 **72.1%로 낮아져**, 풀링이 항상 성능을 높이지는 않는다는 점을 확인했습니다.",
      rows: [
        ["가설", "이미지를 압축하면 **불필요한 세부 정보가 줄고 위치 변화에 강해져** 정확도가 오를 것으로 예상했습니다."],
        ["변경", "Sigmoid와 SGD는 그대로 두고 2×2 MaxPooling 층만 추가했습니다."],
        ["결과", "기준 모델보다 Train은 2.2%p, Test는 4.2%p 낮아졌습니다."],
        ["해석", "합성곱 층이 1개뿐이라 **풀링으로 줄어든 정보를 보완할 층이 없었습니다.** Train과 Test의 차이는 1.3%p로 작아, 과적합이 아니라 과소적합이 심해진 것으로 해석했습니다."],
      ],
      images: [
        [codePool, "실험 2 코드", "합성곱 층 다음에 MaxPooling 층을 추가한 Keras 코드", "1625 / 938"],
        [runPool, "실험 2(Improved_v2)까지 세 모델 비교", "기준 모델과 실험 1, 실험 2의 손실과 정확도 곡선. 실험 2의 최종 Train 0.734, Test 0.721", "1800 / 687"],
      ],
    },
    {
      id: "adam", phase: "개선 실험", key: true, split: true, title: "실험 3. SGD를 Adam으로 변경",
      point: "실험 1의 구조에 Adam을 적용해 Test 정확도를 **85.6%로** 높였습니다.",
      rows: [
        ["가설", "SGD는 모든 가중치에 같은 학습률을 적용해 최적값에 도달하는 속도가 제한됩니다. **가중치마다 학습률을 조절하는 Adam**이 손실을 더 빠르게 줄일 것으로 예상했습니다."],
        ["변경", "ReLU를 적용한 실험 1의 구조는 유지하고 옵티마이저만 Adam으로 바꿨습니다."],
        ["결과", "Train 92.6%, Test 85.6%로 네 모델 중 가장 높았습니다."],
        ["해석", "정확도는 가설대로 올랐지만 Train과 Test의 차이가 1.2%p에서 **7.0%p로 커져** 과적합 경향이 나타났습니다."],
      ],
      images: [
        [codeAdam, "실험 3 코드", "ReLU 구조에 Adam 옵티마이저를 적용한 Keras 코드", "1625 / 890"],
        [runAdam, "실험 3(Improved_v3)까지 네 모델 비교", "네 모델의 손실과 정확도 곡선. 실험 3의 Train 정확도는 0.926까지 계속 오르고 Test 정확도는 Epoch 4 이후 0.86 안팎에 머무름", "1800 / 687"],
      ],
    },
    {
      id: "shape", phase: "개선 실험", title: "MaxPooling 전후의 파라미터 비교",
      point: "출력층에 전달되는 값이 5,408개에서 1,352개로 줄어, 파라미터가 54,170개에서 13,610개로 감소했습니다.",
      gallery: [
        [sumBase, "기준 모델", "기준 모델의 층별 출력 크기와 파라미터 수. 전체 54,170개", "1347 / 1025"],
        [sumPool, "실험 2 (MaxPooling 추가)", "실험 2 모델의 층별 출력 크기와 파라미터 수. 전체 13,610개", "1347 / 1025"],
      ],
    },
    {
      id: "compare", phase: "결과 분석", key: true, title: "네 모델의 정확도와 과적합 비교",
      point: "정확도는 실험 3이 가장 높았지만, **Train과 Test의 차이도 가장 크게** 나타났습니다.",
      table: {
        head: ["모델", "변경 사항", "Train", "Test", "차이"],
        even: true,
        rows: [
          ["기준 모델", "Sigmoid, SGD", "75.6%", "76.3%", "-0.7%p"],
          ["실험 1", "ReLU", "81.2%", "79.9%", "1.2%p"],
          ["실험 2", "MaxPooling", "73.4%", "72.1%", "1.3%p"],
          ["실험 3", "ReLU, Adam", "92.6%", "85.6%", "7.0%p"],
        ],
      },
      bars: { title: "Train과 Test 정확도 차이의 크기", unit: "%p", items: [["실험 3", 7.0, 1], ["실험 2", 1.3], ["실험 1", 1.2], ["기준 모델", 0.7]] },
      note: "차이는 반올림하기 전 정확도로 계산한 값입니다.",
    },
    {
      id: "overfit", phase: "결과 분석", title: "과적합 분석과 보완 방향",
      point: "실험 3은 정확도가 가장 높지만, 일반화 성능을 안정적으로 유지하려면 과적합을 줄여야 합니다.",
      rows: [
        ["관찰", "Test 정확도는 Epoch 4 이후 86% 안팎에 머물렀고, **Train 정확도만 92.6%까지** 계속 올랐습니다."],
        ["판단", "Adam으로 학습 속도가 빨라진 만큼 학습 데이터에 더 맞춰진 것으로 보았습니다. **정확도와 Train–Test 차이를 함께 보고** 모델을 판단했습니다."],
        ["보완 방향", "Dropout과 규제 기법을 추가해 차이를 줄이는 것을 다음 과제로 정했습니다."],
      ],
    },
    {
      id: "again", phase: "결과 분석", title: "재학습으로 결과 확인",
      point: "같은 코드로 다시 학습해도 네 모델의 정확도 순서는 같았습니다.",
      table: {
        head: ["모델", "제출한 결과 (Test)", "다시 학습한 결과 (Test)"],
        rows: [["실험 3", "85.6%", "86.6%"], ["실험 1", "79.9%", "80.1%"], ["기준 모델", "76.3%", "76.1%"], ["실험 2", "72.1%", "71.9%"]],
      },
    },
  ],
};
