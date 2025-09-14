import { useState } from 'react';
import './login.scss';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = 'Email обязателен';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Некорректный формат email';
    }

    if (!password.trim()) {
      newErrors.password = 'Пароль обязателен';
    } else if (password.length < 6) {
      newErrors.password = 'Пароль должен быть минимум 6 символов';
    }

    return newErrors;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log('Logging in with:', { email, password });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin} noValidate>
        <h2>Вход в аккаунт</h2>

        <label>
          Email
          <input
            type="email"
            className={errors.email ? 'error' : ''}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Введите email"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </label>

        <label>
          Пароль
          <input
            type="password"
            className={errors.password ? 'error' : ''}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Введите пароль"
          />
          {errors.password && <span className="error-message">{errors.password}</span>}
        </label>

        <button type="submit">Войти</button>

        {success && <div className="success-message">✅ Вы успешно вошли!</div>}
      </form>
    </div>
  );
};

