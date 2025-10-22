import { TemplateCategory } from './types';

export const EXAMPLE_CONVERSATION = `
Her: Hey, how was your day?
Me: It was pretty good! Super busy but productive. How about you?
Her: Same here, long day. Glad it's over haha.
Me: For sure. Any plans for the weekend?
Her: Not yet! Kinda wanted to just chill. Maybe watch a movie. You?
Me: I was thinking of checking out that new cafe downtown.
Her: Oh, the one with the cool patio? I've heard good things!
Me: Yeah, that's the one! You should come with me if you're free.
Her: I'd love that! What time were you thinking?
Me: How about Saturday around 2pm?
Her: Perfect! See you then :)
Me: Can't wait!
`;

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  {
    categoryId: 'apology',
    title: '💔 Apology Messages',
    templates: [
      { id: 'ap1', title: 'Sincere apology to partner', preview: 'Hey, I’ve been thinking about what happened and I want to sincerely apologize...', fullText: 'Hey, I’ve been thinking about what happened and I want to sincerely apologize for my behavior. It was not fair to you, and I regret my actions. Your feelings are important to me, and I promise to be more mindful in the future. Can we talk when you have a moment?' },
      { id: 'ap2', title: 'Apology to a friend', preview: 'I’m so sorry about yesterday. I was out of line and I really value our friendship...', fullText: 'I’m so sorry about yesterday. I was out of line and I really value our friendship more than being right. I hope you can forgive me.' },
    ],
  },
  {
    categoryId: 'professional',
    title: '💼 Professional Communication',
    templates: [
      { id: 'pro1', title: 'Follow-up after meeting', preview: 'Hi [Name], Thank you for your time today. I enjoyed our conversation about...', fullText: 'Hi [Name], Thank you for your time today. I enjoyed our conversation about [Topic] and I am excited about the next steps. Please let me know if there is anything else you need from my end.' },
      { id: 'pro2', title: 'Requesting a deadline extension', preview: 'Dear [Name], I am writing to respectfully request a brief extension for the [Project Name] deadline...', fullText: 'Dear [Name], I am writing to respectfully request a brief extension for the [Project Name] deadline. Due to [Reason], I need a little more time to ensure the final submission is high quality. Would it be possible to submit it by [New Date]?' },
    ],
  },
  {
    categoryId: 'romantic',
    title: '💕 Romantic Messages',
    templates: [
      { id: 'rom1', title: 'Asking someone out', preview: 'Hey! I had a really great time talking with you the other day. I was wondering if you’d be free to grab coffee sometime this week?', fullText: 'Hey! I had a really great time talking with you the other day. Your energy is amazing and I\'d love to get to know you better. I was wondering if you’d be free to grab coffee sometime this week?' },
      { id: 'rom2', title: 'Expressing feelings', preview: 'Just wanted to say that I’m so happy you’re in my life. You make everything better.', fullText: 'I don\'t say this enough, but I just wanted to tell you how much you mean to me. I’m so happy you’re in my life. You make everything better just by being you.' },
    ],
  },
  {
    categoryId: 'conflict',
    title: '🤝 Conflict Resolution',
    templates: [
      { id: 'con1', title: 'De-escalating a situation', preview: 'I can see you\'re upset, and I want to understand. Can we talk about this calmly?', fullText: 'I can see you\'re upset, and I want to understand. The last thing I want is for us to fight. Can we take a moment and talk about this calmly?' },
      { id: 'con2', title: 'Setting a boundary', preview: 'I understand your perspective, but I need you to respect my decision on this.', fullText: 'I understand your perspective, and I appreciate you sharing it with me. However, this is a firm boundary for me, and I need you to respect my decision on this.' },
    ],
  },
  {
    categoryId: 'social',
    title: '🎉 Social Situations',
    templates: [
      { id: 'soc1', title: 'Politely declining an invitation', preview: 'Thank you so much for the invitation! I really appreciate you thinking of me, but I won\'t be able to make it.', fullText: 'Thank you so much for the invitation! That sounds like so much fun. I really appreciate you thinking of me, but unfortunately, I won\'t be able to make it this time. I hope you have a great time!' },
      { id: 'soc2', title: 'Congratulations message', preview: 'That is amazing news! Huge congratulations to you, I\'m so happy for you!', fullText: 'Oh my gosh, that is amazing news! Huge congratulations to you! I\'m so incredibly happy and proud of you. You deserve all the success!' },
    ],
  },
  {
    categoryId: 'funny',
    title: '😄 Funny & Light-hearted',
    templates: [
      { id: 'fun1', title: 'Icebreaker joke', preview: 'Are you a parking ticket? Because you’ve got fine written all over you.', fullText: 'Are you a parking ticket? Because you’ve got fine written all over you. 😉' },
      { id: 'fun2', title: 'Playful teasing', preview: 'I see you’re using your brain today. Is it a special occasion?', fullText: 'I see you’re using your brain today. Is it a special occasion? Just kidding, you know I think you\'re brilliant!' },
    ],
  },
];
