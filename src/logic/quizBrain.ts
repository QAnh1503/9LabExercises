export interface Question {
  questionText: string;
  questionAnswer: boolean;
}

const QUESTIONS: Question[] = [
  { questionText: 'Mặt Trời mọc ở hướng Đông.', questionAnswer: true },
  { questionText: 'Một năm thường có 400 ngày.', questionAnswer: false },
  { questionText: 'Nước sôi ở 100 độ C (ở áp suất tiêu chuẩn).', questionAnswer: true },
  { questionText: 'Cá heo là một loài cá.', questionAnswer: false },
  { questionText: 'Trái Đất quay quanh Mặt Trời.', questionAnswer: true },
  { questionText: 'Một tuần có 7 ngày.', questionAnswer: true },
  { questionText: 'Con người có 3 lá phổi.', questionAnswer: false },
  { questionText: 'Thủ đô của Việt Nam là Hà Nội.', questionAnswer: true },
  { questionText: 'Số 2 là số nguyên tố chẵn duy nhất.', questionAnswer: true },
  { questionText: 'Tổng 3 góc trong một tam giác bằng 360 độ.', questionAnswer: false },
];

export class QuizBrain {
  private questionNumber = 0;

  getQuestionText(): string {
    return QUESTIONS[this.questionNumber].questionText;
  }

  getCorrectAnswer(): boolean {
    return QUESTIONS[this.questionNumber].questionAnswer;
  }

  getTotalQuestions(): number {
    return QUESTIONS.length;
  }

  getCurrentIndex(): number {
    return this.questionNumber;
  }

  isFinished(): boolean {
    return this.questionNumber >= QUESTIONS.length - 1;
  }

  nextQuestion(): void {
    if (this.questionNumber < QUESTIONS.length - 1) {
      this.questionNumber += 1;
    }
  }

  reset(): void {
    this.questionNumber = 0;
  }
}
