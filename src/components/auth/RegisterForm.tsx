import React from "react";
import { Form, Input, Button, Card, message } from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  SafetyOutlined,
} from "@ant-design/icons";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../../store/authStore";
import type { RegisterData } from "../../services/auth";

export const RegisterForm: React.FC = () => {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values: RegisterData) => {
    try {
      await register(values);
      message.success("¡Cuenta creada exitosamente!");
      navigate("/dashboard", { replace: true });
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Error en el registro";
      message.error(errorMessage);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <Card
        title="Crear Cuenta"
        style={{
          width: 400,
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          marginBottom: "16px",
        }}
        headStyle={{
          textAlign: "center",
          fontSize: "24px",
          fontWeight: "bold",
          borderBottom: "none",
          padding: "20px 0 0 0",
        }}
        bodyStyle={{ padding: "24px" }}
      >
        <Form
          form={form}
          name="register"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            name="name"
            rules={[
              {
                required: true,
                message: "Por favor ingresa tu nombre completo!",
              },
              {
                min: 2,
                message: "El nombre debe tener al menos 2 caracteres!",
              },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Nombre completo"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Por favor ingresa tu email!" },
              { type: "email", message: "Email no válido!" },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Email" size="large" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: "Por favor ingresa tu contraseña!" },
              {
                min: 6,
                message: "La contraseña debe tener al menos 6 caracteres!",
              },
            ]}
            hasFeedback
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Contraseña"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password_confirmation"
            dependencies={["password"]}
            hasFeedback
            rules={[
              { required: true, message: "Por favor confirma tu contraseña!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Las contraseñas no coinciden!")
                  );
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<SafetyOutlined />}
              placeholder="Confirmar contraseña"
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
              Crear Cuenta
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <div
        style={{
          background: "white",
          padding: "16px",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <span style={{ color: "#666" }}>
          ¿Ya tienes una cuenta?{" "}
          <Link
            to="/authentication/login"
            style={{
              color: "#1890ff",
              fontWeight: "500",
              textDecoration: "none",
            }}
          >
            Inicia Sesión
          </Link>
        </span>
      </div>
    </div>
  );
};

export default RegisterForm;
