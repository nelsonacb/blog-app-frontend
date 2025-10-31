import React from "react";
import { Form, Input, Button, Card, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../../store/authStore";
import type { LoginData } from "../../services/auth";

export const LoginForm: React.FC = () => {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form] = Form.useForm();

  const from = (location.state as any)?.from?.pathname || "/";

  const onFinish = async (values: LoginData) => {
    try {
      await login(values);
      message.success("¡Login exitoso!");
      navigate(from, { replace: true });
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || error.message || "Error en el login";
      message.error(errorMessage);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <Card
      title="Iniciar Sesión"
      bordered={false}
      style={{
        width: 400,
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      }}
      headStyle={{
        textAlign: "center",
        fontSize: "24px",
        fontWeight: "bold",
        borderBottom: "none",
        padding: "20px 0 0 0",
      }}
      bodyStyle={{
        padding: "24px",
      }}
    >
      <Form
        form={form}
        name="login"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item
          name="email"
          rules={[
            { required: true, message: "Por favor ingresa tu email!" },
            { type: "email", message: "Email no válido!" },
          ]}
        >
          <Input prefix={<UserOutlined />} placeholder="Email" size="large" />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[
            { required: true, message: "Por favor ingresa tu contraseña!" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Contraseña"
            size="large"
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={isLoading}
            size="large"
            style={{ width: "100%" }}
          >
            Iniciar Sesión
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default LoginForm;
