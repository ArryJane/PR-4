import React, { useState, useRef, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  Switch, 
  Pressable, 
  Alert, 
  StyleSheet, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform 
} from "react-native";

const App = () => {
  // State для полей формы
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [comment, setComment] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [errors, setErrors] = useState({});
  const [isPressed, setIsPressed] = useState(false);

  // Ref для управления фокусом
  const passwordRef = useRef();
  const emailRef = useRef();
  const commentRef = useRef();

  // Функция валидации
  const validate = () => {
    const newErrors = {};

    // Валидация имени
    if (!name.trim()) {
      newErrors.name = "Имя обязательно для заполнения";
    } else if (name.trim().length < 2) {
      newErrors.name = "Имя должно содержать минимум 2 символа";
    }

    // Валидация email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Email обязателен для заполнения";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = "Введите корректный email";
    }

    // Валидация пароля
    if (!password) {
      newErrors.password = "Пароль обязателен для заполнения";
    } else if (password.length < 6) {
      newErrors.password = "Пароль должен содержать минимум 6 символов";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Вызов валидации при изменении полей
  useEffect(() => {
    validate();
  }, [name, email, password, comment]);

  // Обработчик регистрации
  const handleRegister = () => {
    if (validate()) {
      Alert.alert(
        "Успешная регистрация!",
        `Добро пожаловать, ${name}!\nEmail: ${email}\nПодписка: ${isSubscribed ? "активна" : "не активна"}`,
        [{ text: "OK" }]
      );
      
      // Сброс формы (опционально)
      setName("");
      setEmail("");
      setPassword("");
      setComment("");
      setIsSubscribed(false);
    } else {
      Alert.alert("Ошибка", "Пожалуйста, исправьте ошибки в форме");
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Регистрация</Text>

        {/* Поле имени */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Имя *</Text>
          <TextInput
            style={[
              styles.input,
              errors.name && styles.inputError
            ]}
            placeholder="Введите ваше имя"
            value={name}
            onChangeText={setName}
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
          />
          {errors.name && <Text style={styles.error}>{errors.name}</Text>}
        </View>

        {/* Поле email */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email *</Text>
          <TextInput
            ref={emailRef}
            style={[
              styles.input,
              errors.email && styles.inputError
            ]}
            placeholder="Введите ваш email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          {errors.email && <Text style={styles.error}>{errors.email}</Text>}
        </View>

        {/* Поле пароля */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Пароль *</Text>
          <TextInput
            ref={passwordRef}
            style={[
              styles.input,
              errors.password && styles.inputError
            ]}
            placeholder="Введите пароль"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            returnKeyType="next"
            onSubmitEditing={() => commentRef.current?.focus()}
          />
          {errors.password && <Text style={styles.error}>{errors.password}</Text>}
        </View>

        {/* Поле комментария */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Комментарий</Text>
          <TextInput
            ref={commentRef}
            style={[styles.input, styles.textArea]}
            placeholder="Введите ваш комментарий"
            value={comment}
            onChangeText={setComment}
            multiline={true}
            numberOfLines={4}
            maxLength={200}
            textAlignVertical="top"
          />
          <Text style={styles.counter}>
            {comment.length}/200
          </Text>
        </View>

        {/* Переключатель подписки */}
        <View style={styles.switchContainer}>
          <Text style={styles.label}>Подписаться на рассылку</Text>
          <Switch
            value={isSubscribed}
            onValueChange={setIsSubscribed}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isSubscribed ? "#f5dd4b" : "#f4f3f4"}
          />
        </View>

        {/* Кнопка регистрации */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
          onPress={handleRegister}
        >
          <Text style={styles.buttonText}>
            Зарегистрироваться
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  inputError: {
    borderColor: "red",
  },
  textArea: {
    height: 100,
  },
  error: {
    color: "red",
    fontSize: 14,
    marginTop: 5,
  },
  counter: {
    textAlign: "right",
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonPressed: {
    backgroundColor: "#0056CC",
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default App;