// 基础字库 - 这里包含所有可能的字
// 实际项目中可以扩展到2000个
const characterPool = [
    { char: '一', pinyin: 'yī', definition: 'One' },
    { char: '二', pinyin: 'èr', definition: 'Two' },
    { char: '三', pinyin: 'sān', definition: 'Three' },
    { char: '四', pinyin: 'sì', definition: 'Four' },
    { char: '五', pinyin: 'wǔ', definition: 'Five' },
    { char: '六', pinyin: 'liù', definition: 'Six' },
    { char: '七', pinyin: 'qī', definition: 'Seven' },
    { char: '八', pinyin: 'bā', definition: 'Eight' },
    { char: '九', pinyin: 'jiǔ', definition: 'Nine' },
    { char: '十', pinyin: 'shí', definition: 'Ten' },
    { char: '口', pinyin: 'kǒu', definition: 'Mouth' },
    { char: '日', pinyin: 'rì', definition: 'Sun/Day' },
    { char: '月', pinyin: 'yuè', definition: 'Moon/Month' },
    { char: '田', pinyin: 'tián', definition: 'Field' },
    { char: '目', pinyin: 'mù', definition: 'Eye' },
    { char: '大', pinyin: 'dà', definition: 'Big' },
    { char: '小', pinyin: 'xiǎo', definition: 'Small' },
    { char: '人', pinyin: 'rén', definition: 'Person' },
    { char: '山', pinyin: 'shān', definition: 'Mountain' },
    { char: '水', pinyin: 'shuǐ', definition: 'Water' },
    { char: '爸', pinyin: 'bà', definition: 'Dad' },
    { char: '妈', pinyin: 'mā', definition: 'Mom' },
    { char: '哥', pinyin: 'gē', definition: 'Older Brother' },
    { char: '弟', pinyin: 'dì', definition: 'Younger Brother' },
    { char: '姐', pinyin: 'jiě', definition: 'Older Sister' },
    { char: '妹', pinyin: 'mèi', definition: 'Younger Sister' },
    { char: '爷', pinyin: 'yé', definition: 'Grandpa' },
    { char: '奶', pinyin: 'nǎi', definition: 'Grandma' },
    { char: '我', pinyin: 'wǒ', definition: 'Me/I' },
    { char: '你', pinyin: 'nǐ', definition: 'You' },
    { char: '他', pinyin: 'tā', definition: 'He' },
    { char: '她', pinyin: 'tā', definition: 'She' },
    { char: '它', pinyin: 'tā', definition: 'It' },
    { char: '们', pinyin: 'men', definition: 'Plural suffix' },
    { char: '好', pinyin: 'hǎo', definition: 'Good' },
    { char: '爱', pinyin: 'ài', definition: 'Love', traditional: '愛' },
    { char: '家', pinyin: 'jiā', definition: 'Family/Home' },
    { char: '学', pinyin: 'xué', definition: 'Study' },
    { char: '校', pinyin: 'xiào', definition: 'School' },
    { char: '师', pinyin: 'shī', definition: 'Teacher' },
    { char: '上', pinyin: 'shàng', definition: 'Up' },
    { char: '下', pinyin: 'xià', definition: 'Down' },
    { char: '左', pinyin: 'zuǒ', definition: 'Left' },
    { char: '右', pinyin: 'yòu', definition: 'Right' },
    { char: '中', pinyin: 'zhōng', definition: 'Middle' },
    { char: '前', pinyin: 'qián', definition: 'Front' },
    { char: '后', pinyin: 'hòu', definition: 'Back' },
    { char: '里', pinyin: 'lǐ', definition: 'Inside' },
    { char: '外', pinyin: 'wài', definition: 'Outside' },
    { char: '东', pinyin: 'dōng', definition: 'East' },
    { char: '西', pinyin: 'xī', definition: 'West' },
    { char: '南', pinyin: 'nán', definition: 'South' },
    { char: '北', pinyin: 'běi', definition: 'North' },
    { char: '天', pinyin: 'tiān', definition: 'Sky' },
    { char: '地', pinyin: 'dì', definition: 'Earth' },
    { char: '春', pinyin: 'chūn', definition: 'Spring' },
    { char: '夏', pinyin: 'xià', definition: 'Summer' },
    { char: '秋', pinyin: 'qiū', definition: 'Autumn' },
    { char: '冬', pinyin: 'dōng', definition: 'Winter' },
    { char: '风', pinyin: 'fēng', definition: 'Wind' },
    { char: '牛', pinyin: 'niú', definition: 'Cow' },
    { char: '马', pinyin: 'mǎ', definition: 'Horse', traditional: '馬' },
    { char: '羊', pinyin: 'yáng', definition: 'Sheep' },
    { char: '鱼', pinyin: 'yú', definition: 'Fish' },
    { char: '虫', pinyin: 'chóng', definition: 'Insect' },
    { char: '鸟', pinyin: 'niǎo', definition: 'Bird' },
    { char: '草', pinyin: 'cǎo', definition: 'Grass' },
    { char: '花', pinyin: 'huā', definition: 'Flower' },
    { char: '树', pinyin: 'shù', definition: 'Tree' },
    { char: '木', pinyin: 'mù', definition: 'Wood' },
    { char: '林', pinyin: 'lín', definition: 'Forest' },
    { char: '森', pinyin: 'sēn', definition: 'Forest (dense)' },
    { char: '果', pinyin: 'guǒ', definition: 'Fruit' },
    { char: '米', pinyin: 'mǐ', definition: 'Rice' },
    { char: '面', pinyin: 'miàn', definition: 'Noodle/Face' },
    { char: '肉', pinyin: 'ròu', definition: 'Meat' },
    { char: '菜', pinyin: 'cài', definition: 'Vegetable' },
    { char: '茶', pinyin: 'chá', definition: 'Tea' },
    { char: '吃', pinyin: 'chī', definition: 'Eat' },
    { char: '喝', pinyin: 'hē', definition: 'Drink' },
    { char: '红', pinyin: 'hóng', definition: 'Red' },
    { char: '黄', pinyin: 'huáng', definition: 'Yellow' },
    { char: '蓝', pinyin: 'lán', definition: 'Blue' },
    { char: '绿', pinyin: 'lǜ', definition: 'Green' },
    { char: '白', pinyin: 'bái', definition: 'White' },
    { char: '黑', pinyin: 'hēi', definition: 'Black' },
    { char: '金', pinyin: 'jīn', definition: 'Gold' },
    { char: '银', pinyin: 'yín', definition: 'Silver' },
    { char: '光', pinyin: 'guāng', definition: 'Light' },
    { char: '明', pinyin: 'míng', definition: 'Bright' },
    { char: '电', pinyin: 'diàn', definition: 'Electricity' },
    { char: '车', pinyin: 'chē', definition: 'Car' },
    { char: '飞', pinyin: 'fēi', definition: 'Fly' },
    { char: '机', pinyin: 'jī', definition: 'Machine' },
    { char: '工', pinyin: 'gōng', definition: 'Work' },
    { char: '作', pinyin: 'zuò', definition: 'Do/Make' },
    { char: '写', pinyin: 'xiě', definition: 'Write' },
    { char: '读', pinyin: 'dú', definition: 'Read' },
    { char: '书', pinyin: 'shū', definition: 'Book' },
    { char: '画', pinyin: 'huà', definition: 'Draw' },
    { char: '手', pinyin: 'shǒu', definition: 'Hand' },
    { char: '足', pinyin: 'zú', definition: 'Foot' },
    { char: '身', pinyin: 'shēn', definition: 'Body' },
    { char: '心', pinyin: 'xīn', definition: 'Heart' },
    { char: '耳', pinyin: 'ěr', definition: 'Ear' },
    { char: '衣', pinyin: 'yī', definition: 'Clothes' },
    { char: '帽', pinyin: 'mào', definition: 'Hat' },
    { char: '鞋', pinyin: 'xié', definition: 'Shoe' },
    { char: '袜', pinyin: 'wà', definition: 'Sock' },
    { char: '裤', pinyin: 'kù', definition: 'Pants' },
    { char: '跑', pinyin: 'pǎo', definition: 'Run' },
    { char: '跳', pinyin: 'tiào', definition: 'Jump' },
    { char: '走', pinyin: 'zǒu', definition: 'Walk' },
    { char: '坐', pinyin: 'zuò', definition: 'Sit' },
    { char: '立', pinyin: 'lì', definition: 'Stand' },
    { char: '看', pinyin: 'kàn', definition: 'Look' },
    { char: '听', pinyin: 'tīng', definition: 'Listen' },
    { char: '说', pinyin: 'shuō', definition: 'Speak' },
    { char: '话', pinyin: 'huà', definition: 'Word' },
    { char: '语', pinyin: 'yǔ', definition: 'Language' },
    { char: '男', pinyin: 'nán', definition: 'Male' },
    { char: '女', pinyin: 'nǚ', definition: 'Female' },
    { char: '老', pinyin: 'lǎo', definition: 'Old' },
    { char: '少', pinyin: 'shào', definition: 'Young' },
    { char: '多', pinyin: 'duō', definition: 'Many' },
    { char: '少', pinyin: 'shǎo', definition: 'Few' },
    { char: '来', pinyin: 'lái', definition: 'Come' },
    { char: '去', pinyin: 'qù', definition: 'Go' },
    { char: '出', pinyin: 'chū', definition: 'Out' },
    { char: '入', pinyin: 'rù', definition: 'In' },
    { char: '开', pinyin: 'kāi', definition: 'Open' },
    { char: '关', pinyin: 'guān', definition: 'Close' },
    { char: '有', pinyin: 'yǒu', definition: 'Have' },
    { char: '无', pinyin: 'wú', definition: 'None' },
    { char: '是', pinyin: 'shì', definition: 'Is/Am/Are' },
    { char: '不', pinyin: 'bù', definition: 'No' },
    { char: '很', pinyin: 'hěn', definition: 'Very' },
    { char: '真', pinyin: 'zhēn', definition: 'Real' },
    { char: '快', pinyin: 'kuài', definition: 'Fast' },
    { char: '慢', pinyin: 'màn', definition: 'Slow' },
];

export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const dayLabels = {
  Monday: '周一',
  Tuesday: '周二',
  Wednesday: '周三',
  Thursday: '周四',
  Friday: '周五',
  Saturday: '周六',
  Sunday: '周日',
};

// 随机打乱数组
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// 生成新的每周计划
export const generateWeeklyPlan = () => {
    // 假设我们每天需要20个字
    const charsPerDay = 20;
    // 总共需要 7 * 20 = 140 个字
    // 如果池子不够，就循环使用
    
    let pool = [...characterPool];
    // 确保池子足够大
    while (pool.length < charsPerDay * 7) {
        pool = [...pool, ...characterPool];
    }
    
    const shuffled = shuffleArray(pool);
    
    const newPlan = {};
    days.forEach((day, index) => {
        const start = index * charsPerDay;
        newPlan[day] = shuffled.slice(start, start + charsPerDay);
    });
    
    return newPlan;
};
