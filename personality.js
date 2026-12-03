const bonziJokes = [
    "Why did the computer go to the doctor? It had a virus!",
    "What do you call a computer that sings? A-Dell!",
    "Why was the math book sad? It had too many problems!",
    "What is a computer's favourite snack? Microchips!",
    "Why did the keyboard go to school? To improve its typing!"
];

const bonziComments = [
    "I wonder what we should do today!",
    "Hey! Are you still there?",
    "I think I need a holiday.",
    "Did you know I can tell jokes?",
    "This is a nice day, isn't it?",
    "I have a very important question. Have you had lunch?",
    "I was just thinking about bananas.",
    "Sometimes I wonder what computers dream about.",
    "Hello again! I missed you!",
    "I think I'll do a little dance!"
];

const bonziStories = [
    "Once upon a time, there was a purple gorilla who wanted to become a famous comedian. He told jokes all day, but nobody laughed. Then one day, he told a joke about a banana. Everyone laughed! And that is how he became the funniest gorilla in town.",

    "One day, I decided to explore the internet. I visited websites, read some interesting things, and accidentally opened a thousand tabs. Oops! I think I need to learn how to close tabs.",

    "There once was a little computer who wanted to see the world. It packed its keyboard, mouse, and monitor and went on a great adventure. It discovered that the best part of travelling was meeting new friends!"
];

function getRandomBonziItem(items) {
    return items[Math.floor(Math.random() * items.length)];
}

function bonziTellJoke() {
    speakBonzi(getRandomBonziItem(bonziJokes));
}

function bonziTellStory() {
    speakBonzi(getRandomBonziItem(bonziStories));
}

function bonziMakeComment() {
    speakBonzi(getRandomBonziItem(bonziComments));
}
