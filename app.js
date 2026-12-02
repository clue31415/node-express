
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// 병원 데이터
const hospitals = [
  {
    id: 1, name: "A병원", x: 219, y: 163, available: true,
    distance: "1.8km", time: "6분",
    location: "중구", beds: 35, totalBeds: 50, doctors: 12,
    departments: ["응급의학과", "외상외과", "심장내과"]
  },
  {
    id: 2, name: "B병원", x: 232, y: 62, available: false,
    distance: "2.4km", time: "9분",
    location: "종로구", beds: 42, totalBeds: 42, doctors: 9,
    departments: ["응급의학과", "신경외과", "호흡기내과"]
  },
  {
    id: 3, name: "C병원", x: 313, y: 199, available: true,
    distance: "3.1km", time: "11분",
    location: "성동구", beds: 22, totalBeds: 30, doctors: 7,
    departments: ["응급의학과", "외상외과", "정형외과"]
  },
  {
    id: 4, name: "D병원", x: 174, y: 281, available: true,
    distance: "3.8km", time: "13분",
    location: "용산구", beds: 17, totalBeds: 36, doctors: 11,
    departments: ["응급의학과", "심장내과", "신경외과"]
  },
  {
    id: 5, name: "E병원", x: 335, y: 110, available: true,
    distance: "4.5km", time: "16분",
    location: "동대문구", beds: 12, totalBeds: 28, doctors: 6,
    departments: ["응급의학과", "호흡기내과", "소아청소년과"]
  },
  {
    id: 6, name: "F병원", x: 281, y: 356, available: true,
    distance: "5.2km", time: "18분",
    location: "강남구", beds: 8, totalBeds: 45, doctors: 10,
    departments: ["응급의학과", "산부인과", "일반외과"]
  },
  {
    id: 7, name: "G병원", x: 347, y: 274, available: true,
    distance: "6km", time: "21분",
    location: "광진구", beds: 14, totalBeds: 32, doctors: 8,
    departments: ["응급의학과", "신경과", "신경외과"]
  },
  {
    id: 8, name: "H병원", x: 87, y: 141, available: true,
    distance: "6.8km", time: "24분",
    location: "마포구", beds: 38, totalBeds: 40, doctors: 13,
    departments: ["응급의학과", "흉부외과", "심장내과"]
  },
  {
    id: 9, name: "I병원", x: 57, y: 320, available: true,
    distance: "7.6km", time: "27분",
    location: "영등포구", beds: 6, totalBeds: 24, doctors: 5,
    departments: ["응급의학과", "정형외과", "성형외과"]
  },
  {
    id: 10, name: "J병원", x: 351, y: 397, available: true,
    distance: "8.4km", time: "31분",
    location: "송파구", beds: 26, totalBeds: 48, doctors: 14,
    departments: ["응급의학과", "소아외과", "소아청소년과"]
  }
];

// ========================================
// API 1. 특정 병원 정보 조회
// GET /api/hospitals/:id
// ========================================

app.get("/api/hospitals/:id", (req, res) => {
  const id = Number(req.params.id);

  const hospital = hospitals.find(h => h.id === id);

  if (!hospital) {
    return res.status(404).json({
      success: false,
      message: "해당 병원을 찾을 수 없습니다."
    });
  }

  res.json({
    success: true,
    hospital
  });
});

// ========================================
// API 2. 병원 병상 1개 예약
// POST /api/hospitals/:id/reserve
// ========================================

app.post("/api/hospitals/:id/reserve", (req, res) => {
  const id = Number(req.params.id);

  const hospital = hospitals.find(h => h.id === id);

  if (!hospital) {
    return res.status(404).json({
      success: false,
      message: "해당 병원을 찾을 수 없습니다."
    });
  }

  // 병상 이용 불가능
  if (!hospital.available) {
    return res.json({
      success: true,
      available: false,
      message: "현재 이용 가능한 병상이 없습니다.",
      hospital
    });
  }

  // 병상 수 증가
  hospital.beds += 1;

  // 전체 병상과 같아지면 이용 불가능 처리
  if (hospital.beds >= hospital.totalBeds) {
    hospital.available = false;
  }

  res.json({
    success: true,
    available: true,
    message: "병상 예약이 완료되었습니다.",
    hospital
  });
});

// ========================================
// API 3. 전체 병원 정보 조회
// GET /api/hospitals
// ========================================

app.get("/api/hospitals", (req, res) => {
  res.json({
    success: true,
    count: hospitals.length,
    hospitals
  });
});

// 서버 실행
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

/*

const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');

const MONGODB_URL = process.env.MONGODB_URL || (process.env.NODE_ENV === 'production' ? 'mongodb://mongo:27017/okpogo' : 'mongodb://localhost:27017/okpogo');
const MONGODB_DBNAME = process.env.MONGODB_DBNAME || 'okpogo';
const PORT = process.env.PORT || 8080;

const danwordlist = ["씨발", "ㅅㅂ", "ㅆㅂ", "새끼", "지랄", "좆", "엿", "병신", "존나", "썅", "쌍", "죽여", "시발", "돼지", "염병", "정신병자", "한남", "한녀", "년", "페미", "동덕", "게이", "인셀", "걸레", "매춘", "자살", "일베", "승만", "정희", "두환", "명박", "근혜", "무현", "재인", "홍준표", "이재명", "안철수", "조국", "석열", "빨갱", "이기야", "딸", "농ㅋ", "농쭉", "천박", "딜도", "오나", "자위", "섹스", "쎅쓰", "쎅스", "섹수", "니거", "비치", "후장", "딕", "야추", "fuck", "sex", "moron", "bitch", "dick", "slut", "nigger", "위험단어테스트용용용"];

const app = express();
app.use(cors({
  origin: 'https://web-react-m2ppprfddd83a9c3.sel4.cloudtype.app',
  credentials: true,
}));
app.use(bodyParser.json()); // JSON 파싱 미들웨어 추가
app.set('trust proxy', true);

app.post('/api/users/upload', async (req, res, next) => {
  //console.log('postapi');
  let client;
  try {
    client = await MongoClient.connect(MONGODB_URL);
    const collection = client.db(MONGODB_DBNAME).collection('namepw');
    const userinfo = await collection.findOne({ name: req.body[2] });
    console.log(req.body);
    const titlecheck = danwordlist.some(char => req.body[0].includes(char));
    const contentcheck = danwordlist.some(char => req.body[1].includes(char));
    console.log('check',!userinfo, userinfo.ban, userinfo.pw !== req.body[3],req.body[0] == null,req.body[1] == null,titlecheck,contentcheck);
    if (!userinfo || userinfo.ban || userinfo.pw !== req.body[3] || req.body[0] == null || req.body[1] == null || titlecheck || contentcheck) {
      console.log('upload not allowed');
      
      return res.status(403).send({ error: 'Forbidden' });
    } else {
      const collectionp = client.db(MONGODB_DBNAME).collection('post');
      await collectionp.insertOne({
        name: req.body[2],
        title: req.body[0],
        content: req.body[1]
      });
    }
  } catch (err) {
    next(err);
  } finally {
    if (client) {
      client.close();
    }
  }
});

app.post('/api/users/uploal', async (req, res, next) => {
  let client;
  try {
    client = await MongoClient.connect(MONGODB_URL);
    const collection = client.db(MONGODB_DBNAME).collection('namepw');
    const userinfo = await collection.findOne({ name: req.body[2] });
    const collectionp = client.db(MONGODB_DBNAME).collection('post');
    if (req.body[3]=="yuuka") {
      const finddocuments = await collectionp
      .find({})
      .skip(req.body[2]-1)  // 첫 4개 문서 건너뛰기
      .limit(1)  // 5번째 문서 하나만 가져오기
      .toArray();
      const documentToDelete = finddocuments[0];  // 5번째 문서
      await collectionp.deleteOne({ _id: documentToDelete._id });
      await collection.updateOne({ name: documentToDelete.name}, {$set: { ban: true }});
      
    } else if (req.body[3]=="noa"){
      await collectionp.insertOne({
        name: "관리자",
        title: req.body[0],
        content: req.body[1]
      });
    } else if (req.body[3]=="koyuki"){
      await collection.updateOne({ name: req.body[2]}, {$set: { ban: true }});
    } else if (req.body[3]=="koyukijailbreak"){
      await collection.updateOne({ name: req.body[2]}, {$set: { ban: false }});
    } else if (req.body[3]=="rio"){
      await collection.updateOne({ name: req.body[2]}, {$set: { ban: true }});
      await collectionp.deleteMany({ name: req.body[2] });
    }
  } catch (err) {
    next(err);
  } finally {
    if (client) {
      client.close();
    }
  }
});

app.get('/api/users/read', async (req, res, next) => {
  let client;
  try {
    client = await MongoClient.connect(MONGODB_URL);
    const collection = client.db(MONGODB_DBNAME).collection('post');
    
    const postinfo = await collection.find({}).toArray();
    res.send(postinfo);
  } catch (err) {
    next(err);
  } finally {
    if (client) {
      client.close();
    }
  }
});

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}!`);
});

*/
