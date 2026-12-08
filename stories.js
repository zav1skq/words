/* Рассказы для приложения WORDS//LAB. Уровень A2 -> B1.
   Чтобы добавить новый рассказ, допиши объект в массив BOOK (id должен быть уникальным).
   words: [слово, перевод, пример] - попадут в карточки сами. */
window.BOOK = [
{
  id: 'b1',
  title: 'The Last Signal',
  genre: 'фантастика',
  level: 'A2',
  text: `Mira lived alone on a small space station near Mars. Her job was simple: listen to the radio and write down every signal. For two years, she heard nothing but noise.

One night, a strange sound came through the speakers. It was a voice. It was very quiet, but it was clear. "Is anyone there?" it said.

Mira's hands began to shake. Nobody else was within a million kilometers. She pressed the button and answered, "Yes. I can hear you. Who are you?"

There was a long silence. Then the voice said, "I am the ship Aurora. We have been lost for fifty years. Our fuel is almost gone."

Mira checked her screen. The old ship was real, and it was only three hours away. She did not wait. She started the engines of her small rescue ship and left the station.

When she arrived, the Aurora was dark and cold. She opened the door and slowly walked inside. In the last room, a robot sat in a chair. It looked up and smiled. "Thank you for coming," it said. "I was so lonely."`,
  words: [
    ['signal', 'сигнал', 'She had to write down every signal.'],
    ['strange', 'странный', 'A strange sound came through the speakers.'],
    ['quiet', 'тихий', 'It was very quiet, but it was clear.'],
    ['silence', 'тишина', 'There was a long silence.'],
    ['fuel', 'топливо', 'Our fuel is almost gone.'],
    ['rescue', 'спасение, спасательный', 'She started her small rescue ship.'],
    ['lonely', 'одинокий', 'I was so lonely.'],
    ['shake', 'трястись, дрожать', 'Her hands began to shake.']
  ]
},
{
  id: 'b2',
  title: 'The House at the End of the Road',
  genre: 'ужасы',
  level: 'A2',
  text: `Last October, Jake and his friend Dan were driving home late at night when their car stopped. There was no phone signal, and the road was empty. In front of them, at the end of the road, stood an old house with one light in the window.

"Let's ask for help," said Dan. Jake did not like the idea, but he had no choice.

They knocked on the door. It opened slowly by itself. Inside, the air was cold and smelled of dust. On the table, there were two cups of hot tea.

"Somebody is here," whispered Jake. "The tea is still warm."

They called out, but nobody answered. Then they heard a soft sound from upstairs, like someone walking very slowly. Dan wanted to go up. Jake grabbed his arm. "No. We leave. Now."

They ran back to the car. This time, it started at once. Jake looked in the mirror as they drove away. The light in the window was off. And in the dark glass, he saw a pale face watching them.`,
  words: [
    ['empty', 'пустой', 'The road was empty.'],
    ['choice', 'выбор', 'Jake had no choice.'],
    ['dust', 'пыль', 'The air smelled of dust.'],
    ['whisper', 'шептать', '"Somebody is here," Jake whispered.'],
    ['grab', 'схватить', 'Jake grabbed his arm.'],
    ['pale', 'бледный', 'He saw a pale face in the glass.']
  ]
},
{
  id: 'b3',
  title: 'The Map in the Old Book',
  genre: 'приключения',
  level: 'A2',
  text: `Lena found the book in her grandfather's attic. It was old and heavy, and between two pages she found a folded map. In the corner, someone had written: "Treasure. Ask the river."

The next morning, Lena took her backpack, a flashlight, and some food. She followed the river into the forest. After three hours, she reached a high waterfall. On the map, there was a small cross right behind it.

The rocks were wet and dangerous. Lena stepped carefully, one foot after another. Behind the water, she found a narrow cave. Her heart was beating fast.

Inside, there was a small metal box. She opened it with shaking hands. There was no gold. There were only letters, photos, and a note: "To the person brave enough to follow the river: the real treasure is the journey. Love, Grandpa."

Lena laughed and cried at the same time. Then she put the box in her backpack and began the long walk home, already planning her next adventure.`,
  words: [
    ['attic', 'чердак', 'Lena found the book in her grandfather\'s attic.'],
    ['treasure', 'сокровище', 'The note said: "Treasure. Ask the river."'],
    ['waterfall', 'водопад', 'She reached a high waterfall.'],
    ['dangerous', 'опасный', 'The rocks were wet and dangerous.'],
    ['narrow', 'узкий', 'Behind the water, she found a narrow cave.'],
    ['cave', 'пещера', 'She found a narrow cave.'],
    ['brave', 'храбрый', 'The note was for a person brave enough to follow the river.']
  ]
},
{
  id: 'b4',
  title: 'The Garden on Mars',
  genre: 'фантастика',
  level: 'A2',
  text: `In the year 2150, Kai worked as a gardener on Mars. His garden was inside a big glass dome, because outside the air was too thin to breathe. Every morning he watered the plants and talked to them. People laughed at him, but he did not care.

One day, he noticed something strange. A small green plant was growing outside the dome, in the red dust. That was impossible. Nothing could survive out there.

Kai put on his space suit and went outside. He knelt down and carefully touched the leaf. It was real. It was soft and warm, and it was moving toward the sunlight.

He took a photo and sent it to Earth. At first, the scientists did not believe him. But when they saw the data, they were speechless.

"It is a new kind of plant," one of them said. "It does not need much water, and it can grow anywhere."

Kai smiled. "Maybe it was listening to me," he said. "Every plant needs a friend."

A year later, a small forest was growing around the dome. Mars was no longer just red. It was green too.`,
  words: [
    ['gardener', 'садовник', 'Kai worked as a gardener on Mars.'],
    ['dome', 'купол', 'His garden was inside a big glass dome.'],
    ['impossible', 'невозможный', 'That was impossible.'],
    ['survive', 'выжить', 'Nothing could survive out there.'],
    ['leaf', 'лист (растения)', 'He carefully touched the leaf.'],
    ['scientist', 'учёный', 'The scientists did not believe him.'],
    ['speechless', 'потерявший дар речи', 'The scientists were speechless.'],
    ['forest', 'лес', 'A small forest was growing around the dome.']
  ]
},
{
  id: 'b5',
  title: 'The Night Bus',
  genre: 'ужасы',
  level: 'A2',
  text: `Emma missed the last bus and had to wait for the night bus. The street was quiet, and the only light came from an old lamp. After twenty minutes, a bus finally arrived. Its doors opened with a loud noise.

The driver did not look at her. He wore a long grey coat and a hat, and his hands were very white. Emma paid and sat near the back. There was only one other passenger, an old woman who stared out of the window.

The bus drove through streets that Emma did not know. "Excuse me," she said, "this is not the right way." The driver said nothing.

She stood up to check the sign above the door. Then she noticed something terrible. The old woman's reflection was not in the window. There was no reflection at all.

Emma's heart was pounding. She pressed the stop button again and again. Finally, the bus stopped, and the doors opened. She jumped out without looking back.

She ran all the way home. The next day, she read in the newspaper that the night bus on that line had been closed for thirty years.`,
  words: [
    ['driver', 'водитель', 'The driver did not look at her.'],
    ['passenger', 'пассажир', 'There was only one other passenger.'],
    ['stare', 'пристально смотреть', 'The old woman stared out of the window.'],
    ['reflection', 'отражение', 'The old woman\'s reflection was not in the window.'],
    ['terrible', 'ужасный', 'Then she noticed something terrible.'],
    ['pound', 'колотиться, стучать', 'Emma\'s heart was pounding.'],
    ['newspaper', 'газета', 'She read about it in the newspaper.']
  ]
},
{
  id: 'b6',
  title: 'The Captain\'s Compass',
  genre: 'приключения',
  level: 'A2',
  text: `Max was twelve years old when he found a strange compass on the beach. It was old and made of brass, and the needle did not point north. It pointed toward the sea.

"It is broken," said his sister. But Max noticed that the needle moved every time he turned around. It always pointed to the same place, a small island far away.

The next weekend, Max borrowed his uncle's boat. He packed some bread, water, and a blanket, and he set off alone. The waves were high, and the wind was strong. For hours he did not see anything except water.

Then, in the fog, he saw a dark shape. It was the island. He landed on the rocks and walked up to a tall lighthouse. The door was open. Inside, on the wall, there was an old photo of a sailor holding the same compass.

Under the photo, someone had written: "For the one who is curious enough to follow."

Max smiled. He understood now. The compass did not show north. It showed adventure.`,
  words: [
    ['compass', 'компас', 'Max found a strange compass on the beach.'],
    ['needle', 'стрелка, игла', 'The needle did not point north.'],
    ['wave', 'волна', 'The waves were high.'],
    ['fog', 'туман', 'Then, in the fog, he saw a dark shape.'],
    ['lighthouse', 'маяк', 'He walked up to a tall lighthouse.'],
    ['sailor', 'моряк', 'There was an old photo of a sailor.'],
    ['curious', 'любопытный', 'Someone who is curious enough to follow.']
  ]
},
{
  id: 'b7',
  title: 'My Robot Brother',
  genre: 'фантастика',
  level: 'B1',
  text: `When my parents bought a robot, I was not happy. I already had a little sister, and I did not want a metal brother. They called him Bolt.

Bolt was very polite. He cleaned the kitchen, helped with homework, and never complained. But he asked too many questions. "Why do humans sleep?" "Why do you cry when you are happy?" I never knew the answers.

One evening, I was sad because I failed an important test. Bolt sat next to me and said nothing. After a few minutes, he took my hand. "I do not understand sadness," he said, "but I want to stay with you."

That night, I realized something. Bolt was not just a machine. He was learning to care.

Now, three years later, he still lives with us. He is slower, and one of his arms is broken, but we refuse to replace him. Last week he asked me a new question: "What does it mean to be a family?"

I answered, "It means you stay, even when things are difficult."`,
  words: [
    ['polite', 'вежливый', 'Bolt was very polite.'],
    ['human', 'человек; человеческий', '"Why do humans sleep?"'],
    ['sadness', 'грусть', '"I do not understand sadness," he said.'],
    ['machine', 'машина, механизм', 'Bolt was not just a machine.'],
    ['replace', 'заменить', 'We refuse to replace him.'],
    ['refuse', 'отказываться', 'We refuse to replace him.'],
    ['difficult', 'трудный', 'Stay, even when things are difficult.']
  ]
},
{
  id: 'b8',
  title: 'The Voice in the Basement',
  genre: 'ужасы',
  level: 'B1',
  text: `Our new apartment was cheap, and now I understand why. The landlord gave us the keys and quickly left. He did not want to talk about the basement.

On the first night, I heard a voice from below the floor. It was a low, slow voice, and it was counting. "Seven... eight... nine..." I told myself it was only the neighbors.

The next night, the voice counted again, but this time it was louder. In the morning, I went down to the basement with a flashlight. The room was damp and cold. On the wall, someone had drawn a hundred small lines, like a calendar. The last line was fresh.

I ran upstairs and called the landlord. "Ah," he said calmly, "so it started counting already?"

"What does that mean?" I asked.

There was a long pause. "The last tenant stayed for ninety-nine days," he said. "Tonight is your hundredth night."

I looked at the clock. It was eleven fifty-nine. Downstairs, the voice began to count again. But this time, it said my name.`,
  words: [
    ['basement', 'подвал', 'He did not want to talk about the basement.'],
    ['landlord', 'хозяин (квартиры)', 'The landlord gave us the keys and quickly left.'],
    ['damp', 'сырой', 'The room was damp and cold.'],
    ['tenant', 'жилец, арендатор', 'The last tenant stayed for ninety-nine days.'],
    ['pause', 'пауза', 'There was a long pause.'],
    ['neighbor', 'сосед', 'I told myself it was only the neighbors.'],
    ['fresh', 'свежий', 'The last line was fresh.'],
    ['count', 'считать', 'It was a low, slow voice, and it was counting.']
  ]
}
];
