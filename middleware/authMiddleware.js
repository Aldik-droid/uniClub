const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Извлекаем токен из заголовка "Bearer <TOKEN>"
      token = req.headers.authorization.split(' ')[1];

      // Декодируем токен
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Находим юзера и записываем в объект запроса (без пароля)
      req.user = await User.findById(decoded.id).select('-password');

      next(); // Пропускаем дальше
    } catch (error) {
      res.status(401).json({ message: 'Не авторизован, токен не подошел' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Нет токена, доступ запрещен' });
  }
};

module.exports = { protect };