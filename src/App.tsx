import { useState } from "react";
import {
  Form,
  Input,
  Checkbox,
  Button,
  Typography,
  message,
} from "antd";
import "./App.css";

const { Title } = Typography;

function App() {
  const [loading, setLoading] = useState(false);

  const onFinish = (values: {
    email: string;
    password: string;
    remember: boolean;
  }) => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (
        values.email === "ndkcemail@gmail.com" &&
        values.password === "password123"
      ) {
        message.success("Login Successful!");

        if (values.remember) {
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("rememberMe");
        }
      } else {
        message.error("Incorrect email or password.");
      }
    }, 2000);
  };

  return (
    <div className="container">
      <Title level={2} className="title">
        LOGIN FORM
      </Title>

      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Email Address"
          name="email"
          rules={[
            {
              required: true,
              message: "Please enter your email.",
            },
            {
              type: "email",
              message: "Please enter a valid email.",
            },
          ]}
        >
          <Input placeholder="Enter your email" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            {
              required: true,
              message: "Please enter your password.",
            },
            {
              min: 8,
              message: "Password must be at least 8 characters.",
            },
          ]}
        >
          <Input.Password placeholder="Enter your password" />
        </Form.Item>

        <Form.Item
          name="remember"
          valuePropName="checked"
        >
          <Checkbox>Remember Me</Checkbox>
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            className="login-btn"
            loading={loading}
            disabled={loading}
          >
            Login
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default App;