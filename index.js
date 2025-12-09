const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const todoRoutes = require('./routers/todoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/todo-db';

// 미들웨어
app.use(cors());
app.use(express.json());

// 기본 라우트
app.get('/', (req, res) => {
  res.json({ message: 'Todo Backend API 서버가 실행 중입니다!' });
});

// Todo 라우트
app.use('/api/todos', todoRoutes);

// MongoDB 연결 후 서버 시작
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('몽고디비 연결 성공');
    app.listen(PORT, () => {
      console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
    });
  })
  .catch((error) => {
    console.error('MongoDB 연결 실패:', error.message);
  });

