export interface Story {
  storyTitle: string;
  choice1: string;
  choice2: string;
}

const STORIES: Story[] = [
  {
    storyTitle:
      'Xe của bạn bị nổ lốp trên con đường vắng giữa rừng, điện thoại không có sóng. Một chiếc xe bán tải dừng lại bên cạnh, người tài xế mở cửa hỏi: "Đi nhờ không bạn?".',
    choice1: 'Lên xe luôn. Cảm ơn anh nhiều!',
    choice2: 'Hỏi thử xem anh ta có phải người tốt không đã.',
  },
  {
    storyTitle: 'Anh ta gật đầu từ tốn, chẳng hề tỏ ra khó chịu trước câu hỏi của bạn.',
    choice1: 'Thấy cũng thật thà. Mình lên xe thôi.',
    choice2: 'Thôi, mình tự biết cách thay lốp xe mà.',
  },
  {
    storyTitle:
      'Đang đi trên đường, người tài xế bắt đầu kể chuyện với vẻ mặt ngày càng căng thẳng. Anh ta nhờ bạn mở hộc đựng đồ phía trước. Bên trong có một cuộn băng nhạc cũ và một chiếc đèn pin.',
    choice1: 'Bật cuộn băng nhạc lên nghe cùng anh ấy cho vui.',
    choice2: 'Giả vờ đau bụng xin xuống xe ngay lập tức.',
  },
  {
    storyTitle:
      'Bạn quyết định ở lại tự thay lốp xe. May mắn là chỉ 15 phút sau bạn đã thay xong và lái xe về nhà an toàn trước khi trời tối!',
    choice1: 'Chơi lại',
    choice2: '',
  },
  {
    storyTitle:
      'Bạn vội vã xuống xe giữa đường vắng. Trời bắt đầu mưa to, nhưng may sao có một đoàn xe du lịch đi ngang qua và cho bạn đi nhờ về thị trấn.',
    choice1: 'Chơi lại',
    choice2: '',
  },
  {
    storyTitle:
      'Tiếng nhạc vui vẻ khiến không khí trên xe thoải mái hẳn lên. Hóa ra anh ấy là một người rất tốt bụng và đã chở bạn về tận trung tâm thị trấn an toàn!',
    choice1: 'Chơi lại',
    choice2: '',
  },
];

export class StoryBrain {
  private storyNumber = 0;

  getStory(): string {
    return STORIES[this.storyNumber].storyTitle;
  }

  getChoice1(): string {
    return STORIES[this.storyNumber].choice1;
  }

  getChoice2(): string {
    return STORIES[this.storyNumber].choice2;
  }

  getStoryNumber(): number {
    return this.storyNumber;
  }

  buttonShouldBeVisible(): boolean {
    return this.storyNumber === 0 || this.storyNumber === 1 || this.storyNumber === 2;
  }

  nextStory(choiceNumber: 1 | 2): void {
    if (choiceNumber === 1 && this.storyNumber === 0) {
      this.storyNumber = 2;
    } else if (choiceNumber === 2 && this.storyNumber === 0) {
      this.storyNumber = 1;
    } else if (choiceNumber === 1 && this.storyNumber === 1) {
      this.storyNumber = 2;
    } else if (choiceNumber === 2 && this.storyNumber === 1) {
      this.storyNumber = 3;
    } else if (choiceNumber === 1 && this.storyNumber === 2) {
      this.storyNumber = 5;
    } else if (choiceNumber === 2 && this.storyNumber === 2) {
      this.storyNumber = 4;
    } else if (this.storyNumber === 3 || this.storyNumber === 4 || this.storyNumber === 5) {
      this.storyNumber = 0;
    }
  }
}
