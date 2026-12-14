/*  ♥ YOUR LOVE NOTES FILE ♥
    This is the only file you need to edit. Change the words between the "quotes",
    keep the quotes and the commas, then save.
    Add as many lines to any list as you like. One is picked at random.
*/
window.NOOK = {
  herName: "Dr. PriyaPuchku",          // what the website calls her
  yourName: "Moon",       // how you sign your notes
  mascotPhoto: "",              // to use your own picture: upload me.jpg next to this file, then write "me.jpg"

  // Welcome screen, by time of day (her device's clock)
  greetings: {
    earlyMorning: { title: "You're up early", notes: [            // 5am – 8am
      "The sun is barely awake and you already are. I'm so proud of you, amar PuchkuRani.",
      "My Sunshine! Sip something warm first, then we begin." ] },
    morning: { title: "Good morning", notes: [                    // 8am – 12pm
      "Good morning, Babypuchkuuuu. These flowers are for you and your beautiful brain.",
      "A fresh day, a fresh page. One little stitch at a time, okay?" ] },
    afternoon: { title: "Good afternoon", notes: [                // 12pm – 5pm
      "Have you eaten? Please eat. Then come back and be brilliant.",
      "Halfway through the day and I'm still thinking about you." ] },
    evening: { title: "Good evening", notes: [                    // 5pm – 9pm
      "Whatever you managed today counts. I'm proud of all of it.",
      "The sky is turning pink, just like your little study nook.Keep going I am here with you always Sweetheart" ] },
    night: { title: "Hello, Amar Darlingg", notes: [                  // 9pm – 12am
      "One gentle session, then rest. You matter more than any syllabus and I love you endlessly",
      "I hope today was kind to you. If it wasn't, come here for a hug." ] },
    lateNight: { title: "Still awake?", notes: [                  // 12am – 5am
      "It's very late, my love. Sleep helps you remember what you studied.",
      "Close the books soon, okay? I'll keep your flowers safe till morning." ] }
  },

  // Reminders (in minutes). They show while the website is open.
  timing: { water: 45, break: 50, breathe: 90, longStudy: 120 },
  water:   [ "Water break! Three big sips for me, please.", "Hydrate, my little flower. Flowers need water." ],
  breaks:  [ "You've worked so well. Stand up, stretch, look at something far away.", "Break time! Five minutes. The books will wait." ],
  breathe: [ "Breathe with me for a moment. You're safe and you're doing fine.", "Shoulders down, jaw soft. Slow breaths with me." ],
  planReminder: [ "Psst, it's time for this one:", "Your plan is waiting for you:" ],
  planDone: [ "You did it! I knew you would.", "Ticked! One more pretty stitch in your blanket.", "Look at you go. So proud of you Jaanu you did very well!" ],

  // Motivation (the "I need a pep talk" button, and after long study sessions)
  motivation: [
    "My love, you don't have to finish everything today. A crochet blanket is made one loop at a time, and nobody looks at the first loop and calls it a failure. Do the next small thing. I'm cheering for you the whole way.",
    "I know it feels heavy sometimes. You've been through hard chapters before and you got to the end of them. You are clever, you are stubborn in the best way, and you are not doing this alone.",
    "Look how long you've stayed with it. That takes real strength. Whatever the result, the girl who keeps trying is the one I adore.",
      "Babu its fine if you dont get everything done today, showing up matters the most and always remember you'll be able to do it no matter what.It is meant for you and it wil be yours!!",
    "That medical seat is yours and you will be a doctor one day, for that today will count and your hardwork would give you your sweet result!!",
    "You are close jaanu just a bit more and you'll be done Sweetheart I am here with you",
    " You can do it my Doctor Priyiadarshini Senapati, I know its tough but whats strongert is you and your willpower, I know you will do it shona. Show the whole world what you have got MY QUEEEN!!!",
    " Giving up is not in the blood my Queen and you should fly so high where people cannot see how high you stand."
  ],

  // Study streak rewards (days in a row)
  rewards: [
    { days: 1,   name: "First stitch",     message: "You started! That's the hardest part." },
    { days: 3,   name: "Little bud",       message: "Three days in a row. Reward: one long hug, redeemable any time." },
    { days: 7,   name: "Daisy week",       message: "A whole week! I owe you your favourite snack." },
    { days: 14,  name: "Tulip fortnight",  message: "Two weeks of showing up. Movie date, you pick." },
    { days: 30,  name: "Rose month",       message: "A month! You deserve real flowers for this one." },
    { days: 50,  name: "Golden yarn",      message: "Fifty days. I'm completely amazed by you." },
    { days: 100, name: "Doctor Madam", message: "One hundred days. There are no words, only kisses." }
  ]
};