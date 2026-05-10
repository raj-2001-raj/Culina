const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/lib/translations.ts');
let content = fs.readFileSync(filePath, 'utf8');

const english = {
  q1: {
    question: "When managing meals at home, which step takes up the most of your mental energy?",
    options: [
      "Figuring out what recipes to make",
      "Keeping track of what's already in the fridge",
      "The actual grocery shopping & ordering",
      "Balancing dietary needs/health goals"
    ]
  },
  q2: {
    question: "If you could magically improve one thing about your household's food habits, what would it be?",
    options: [
      "Cutting down on spoiled/wasted food",
      "Significantly reducing our monthly grocery bill",
      "Consistently hitting our fitness/nutrition goals",
      "Getting back hours of free time every week"
    ]
  },
  q3: {
    question: "To make meals easier during a busy week, which of these do you currently spend money on?",
    options: [
      "Takeout & Delivery (UberEats, Deliveroo, etc.)",
      "Meal kit subscriptions (HelloFresh, etc.)",
      "Premium pre-made meals",
      "I don't — I just cook whatever I can find"
    ]
  },
  q4: {
    question: "Which 'Smart Kitchen' capability would make you instantly download the Culina app?",
    options: [
      "Auto-generates recipes for expiring ingredients",
      "Automatically orders groceries at the lowest prices",
      "Tracks exact macros/calories and plans my week",
      "Warns me before I buy something I already have"
    ]
  }
};

const stringifyProperly = (obj) => {
    return JSON.stringify(obj, null, 4).replace(/"([^"]+)":/g, '$1:');
};

content = content.replace(/q1: \{\s*question: ['"]How often do you stress about deciding what to cook\?['"],\s*options: \['Every day', 'A few times a week', 'Rarely', 'Never'\],\s*\},/, `q1: ${stringifyProperly(english.q1)},`);
content = content.replace(/q2: \{\s*question: ["']What's your biggest kitchen frustration\?["'],\s*options: \[\s*'Food waste & spoilage',\s*'Not hitting health goals',\s*'Grocery shopping & budget',\s*'Time spent planning meals',\s*\],\s*\},/, `q2: ${stringifyProperly(english.q2)},`);
content = content.replace(/q3: \{\s*question: ["']What best describes you\?["'],\s*options: \[\s*'Busy parent \/ family chef',\s*'Fitness & health focused',\s*'Eco & sustainability minded',\s*'Young professional \/ student',\s*\],\s*\},/, `q3: ${stringifyProperly(english.q3)},`);
content = content.replace(/q4: \{\s*question: ["']How much would you pay for fully automated meal planning\?["'],\s*options: \["Nothing, I'd want it free", '€3–5 \/ month', '€7–10 \/ month', '€12\+ \/ month'\],\s*\},/, `q4: ${stringifyProperly(english.q4)},`);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Done');
