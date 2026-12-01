/* 课程数据唯一来源。更新课程时只需修改本文件，并修改 updatedAt。
 * weeks 是实际开课的教学周；weekday 为周一=1，…，周日=7。
 * 不要删除开头的 window.COURSE_DATA = 或最后的分号。
 * 修改方法、临时调整格式和发布步骤见 使用与维护.md。
 * 已清理第14周以前的历史安排；日语：第14—18周周日下午两次课。
 */
window.COURSE_DATA = {
  "className": "课程查询",
  "timezone": "Asia/Shanghai",
  "updatedAt": "2026-12-01T17:02:04+08:00",
  "term": {
    "weekOneMonday": "2026-08-31",
    "firstPublishedWeek": 14,
    "lastPublishedWeek": 18,
    "note": "按提供的教务课表周次整理；第7周为10月12日至18日。节假日、补课及后续调整需由学习委员另行维护。"
  },
  "study": {
    "enabled": true,
    "weekdays": [1, 2, 3, 4, 5, 6, 7],
    "excludedDates": [],
    "checkStart": "18:00",
    "checkEnd": "19:30",
    "start": "18:30",
    "end": "20:00",
    "room": "一教404",
    "note": "晚自习"
  },
  "courses": [
    {
      "id": "policy-sat",
      "weekday": 6,
      "weeks": [
        14,
        15,
        16
      ],
      "start": "10:20",
      "end": "12:00",
      "name": "形式与政策课",
      "kind": "理论",
      "room": "二教B102（厚德楼）",
      "teacher": "杜晓红",
      "note": ""
    },
    {
        "id":  "chem-group1-1-lab",
        "weekday":  1,
        "weeks": [16],
        "start":  "08:20",
        "end":  "10:00",
        "name":  "无机与分析化学B1（实验·一组）",
        "kind":  "实验",
        "labGroups":  [
                          1
                      ],
        "room":  "实验楼B507",
        "teacher":  "王一婷",
        "note":  "仅一组同学上课。"
    },
    {
        "id":  "chem-group2-1-lab",
        "weekday":  1,
        "weeks": [16],
        "start":  "15:20",
        "end":  "16:50",
        "name":  "无机与分析化学B1（实验·二组）",
        "kind":  "实验",
        "labGroups":  [
                          2
                      ],
        "room":  "实验楼B507",
        "teacher":  "王一婷",
        "note":  "仅二组同学上课。"
    },
    {
        "id":  "chem-group1-3-lab",
        "weekday":  3,
        "weeks": [16],
        "start":  "08:20",
        "end":  "10:00",
        "name":  "无机与分析化学B1（实验·一组）",
        "kind":  "实验",
        "labGroups":  [
                          1
                      ],
        "room":  "实验楼B507",
        "teacher":  "王一婷",
        "note":  "仅一组同学上课。"
    },
    {
        "id":  "chem-group2-3-lab",
        "weekday":  3,
        "weeks": [16],
        "start":  "15:20",
        "end":  "16:50",
        "name":  "无机与分析化学B1（实验·二组）",
        "kind":  "实验",
        "labGroups":  [
                          2
                      ],
        "room":  "实验楼B507",
        "teacher":  "王一婷",
        "note":  "仅二组同学上课。"
    },
    {
        "id":  "chem-group2-wed-midday-lab",
        "weekday":  3,
        "weeks": [16],
        "start":  "10:20",
        "end":  "12:00",
        "name":  "无机与分析化学B1（实验·二组）",
        "kind":  "实验",
        "labGroups":  [
                          2
                      ],
        "room":  "实验楼B507",
        "teacher":  "王一婷",
        "note":  "仅二组同学上课。"
    },
    {
      "id": "japanese-sun-early", "weekday": 7,
      "audience": "japanese",
      "weeks": [14,15,16,17,18],
      "start": "13:20", "end": "15:00",
      "name": "日语课（日语生注意）", "kind": "",
      "room": "一教B102", "teacher": "", "note": ""
    },
    {
      "id": "japanese-sun-late", "weekday": 7,
      "audience": "japanese",
      "weeks": [14,15,16,17,18],
      "start": "15:20", "end": "16:50",
      "name": "日语课（日语生注意）", "kind": "",
      "room": "一教B102", "teacher": "", "note": ""
    },
    {
      "id": "english-group1-tue", "weekday": 2,
      "weeks": [14,15,16,17,18],
      "start": "08:20", "end": "10:00",
      "name": "英语课（A，B1,B4,B7,B8）", "kind": "分班课程",
      "room": "", "roomOmitted": true, "teacher": "",
      "note": "仅对应英语分班同学上课；教室和老师请按本人分班安排确认。"
    },
    {
      "id": "english-group2-tue", "weekday": 2,
      "weeks": [14,15,16,17,18],
      "start": "10:20", "end": "12:00",
      "name": "英语课（B2，B3，B5，B6，B9，C1，C2）", "kind": "分班课程",
      "room": "", "roomOmitted": true, "teacher": "",
      "note": "仅对应英语分班同学上课；教室和老师请按本人分班安排确认。"
    },
    {
      "id": "english-group1-thu", "weekday": 4,
      "weeks": [14,15,16,17,18],
      "start": "13:20", "end": "15:00",
      "name": "英语课（A，B1,B4,B7,B8）", "kind": "分班课程",
      "room": "", "roomOmitted": true, "teacher": "",
      "note": "仅对应英语分班同学上课；教室和老师请按本人分班安排确认。"
    },
    {
      "id": "english-group2-thu", "weekday": 4,
      "weeks": [14,15,16,17,18],
      "start": "15:20", "end": "16:50",
      "name": "英语课（B2，B3，B5，B6，B9，C1，C2）", "kind": "分班课程",
      "room": "", "roomOmitted": true, "teacher": "",
      "note": "仅对应英语分班同学上课；教室和老师请按本人分班安排确认。"
    },
    {
      "id": "morning-mon", "weekday": 1,
      "weeks": [14,15,16,17,18],
      "start": "07:30", "end": "08:00",
      "name": "早自习", "kind": "自习",
      "room": "一教404", "teacher": "", "note": ""
    },
    {
      "id": "morning-tue", "weekday": 2,
      "weeks": [14,15,16,17,18],
      "start": "07:30", "end": "08:00",
      "name": "早自习", "kind": "自习",
      "room": "一教404", "teacher": "", "note": ""
    },
    {
      "id": "morning-wed", "weekday": 3,
      "weeks": [14,15,16,17,18],
      "start": "07:30", "end": "08:00",
      "name": "早自习", "kind": "自习",
      "room": "一教404", "teacher": "", "note": ""
    },
    {
      "id": "morning-thu", "weekday": 4,
      "weeks": [14,15,16,17,18],
      "start": "07:30", "end": "08:00",
      "name": "早自习", "kind": "自习",
      "room": "一教404", "teacher": "", "note": ""
    },
    {
      "id": "morning-fri", "weekday": 5,
      "weeks": [14,15,16,17,18],
      "start": "07:30", "end": "08:00",
      "name": "早自习", "kind": "自习",
      "room": "一教404", "teacher": "", "note": ""
    },
    {
      "id": "morning-sat", "weekday": 6,
      "weeks": [14,15,16,17,18],
      "start": "07:30", "end": "08:00",
      "name": "早自习", "kind": "自习",
      "room": "一教404", "teacher": "", "note": ""
    },
    {
      "id": "morning-sun", "weekday": 7,
      "weeks": [14,15,16,17,18],
      "start": "07:30", "end": "08:00",
      "name": "早自习", "kind": "自习",
      "room": "一教404", "teacher": "", "note": ""
    },
    {
      "id": "chem-mon-theory", "weekday": 1,
      "weeks": [14,15,17],
      "start": "08:20", "end": "10:00",
      "name": "无机与分析化学B1", "kind": "理论",
      "room": "三教115", "teacher": "于淼", "note": ""
    },
    {
      "id": "chem-wed-theory", "weekday": 3,
      "weeks": [14,15,17],
      "start": "08:20", "end": "10:00",
      "name": "无机与分析化学B1", "kind": "理论",
      "room": "三教115", "teacher": "于淼", "note": ""
    },
    {
      "id": "chinese-thu", "weekday": 4,
      "weeks": [14,16,18],
      "start": "08:20", "end": "10:00",
      "name": "大学语文2", "kind": "理论",
      "room": "一教B105", "teacher": "贾晶", "note": ""
    },
    {
      "id": "math-mon", "weekday": 1,
      "weeks": [14,15,16,17,18],
      "start": "10:20", "end": "12:00",
      "name": "高等数学A1", "kind": "理论",
      "room": "三教213", "teacher": "牛艳秋", "note": ""
    },
    {
      "id": "chem-thu-lab", "weekday": 4,
      "weeks": [16],
      "start": "10:20", "end": "12:00",
      "labGroups": [1], "name": "无机与分析化学B1（实验·一组）", "kind": "实验",
      "room": "实验楼B507", "teacher": "王一婷", "note": ""
    },
    {
      "id": "sport-fri", "weekday": 5,
      "weeks": [14,15,16],
      "start": "10:20", "end": "12:00",
      "name": "体育1", "kind": "理论",
      "room": "第一田径场", "teacher": "贾远航", "note": ""
    },
    {
      "id": "chinese-mon", "weekday": 1,
      "weeks": [14,15,16,17],
      "start": "13:20", "end": "15:00",
      "name": "大学语文2", "kind": "理论",
      "room": "一教B105", "teacher": "贾晶", "note": ""
    },
    {
      "id": "math-tue", "weekday": 2,
      "weeks": [14,15,16,17,18],
      "start": "13:20", "end": "15:00",
      "name": "高等数学A1", "kind": "理论",
      "room": "三教213", "teacher": "牛艳秋", "note": ""
    },
    {
      "id": "ethics-fri", "weekday": 5,
      "weeks": [14,15,16],
      "start": "13:20", "end": "15:00",
      "name": "思想道德与法治", "kind": "理论",
      "room": "三教121", "teacher": "杜晓红", "note": ""
    },
    {
      "id": "ethics-tue", "weekday": 2,
      "weeks": [14,15,16,17],
      "start": "15:20", "end": "16:50",
      "name": "思想道德与法治", "kind": "理论",
      "room": "三教121", "teacher": "杜晓红", "note": ""
    },
    {
      "id": "ai-fri", "weekday": 5,
      "weeks": [15],
      "start": "15:20", "end": "16:50",
      "name": "人工智能导论", "kind": "理论",
      "room": "实验楼B420", "teacher": "张锦", "note": ""
    },
    {
      "id": "ai-sat", "weekday": 6,
      "weeks": [14],
      "start": "15:20", "end": "16:50",
      "name": "人工智能导论", "kind": "理论",
      "room": "实验楼B420", "teacher": "张锦", "note": ""
    },
    {
      "id": "art-tue", "weekday": 2,
      "weeks": [14],
      "start": "18:00", "end": "19:30",
      "name": "大学美育", "kind": "理论",
      "room": "一教B201", "teacher": "李辰", "note": ""
    },
    {
      "id": "ai-fri-evening-week14",
      "weekday": 5,
      "weeks": [14],
      "start": "18:00",
      "end": "19:30",
      "name": "人工智能导论",
      "kind": "理论",
      "room": "实验楼B420",
      "teacher": "张锦",
      "note": ""
    }
  ],
  "changes": [
    {
      "id": "ai-exam-20261216",
      "action": "add",
      "date": "2026-12-16",
      "confirmedAt": "2026-11-29T20:56:47+08:00",
      "emphasize": true,
      "adjustmentTitle": "考试提醒：12月16日 14:05–15:05 人工智能导论考试",
      "adjustmentSummary": "12月16日（周三）14:05–15:05为人工智能导论考试时间，考场待公布，请提前安排复习并留意后续考场通知。",
      "note": "考试提醒：12月16日14:05–15:05，人工智能导论考试，考场待公布。",
      "course": {
        "start": "14:05",
        "end": "15:05",
        "name": "人工智能导论考试",
        "kind": "考试",
        "room": "考场待公布",
        "teacher": "",
        "note": "请留意后续考场通知。"
      }
    }
  ],
  "studyExceptions": []
};
