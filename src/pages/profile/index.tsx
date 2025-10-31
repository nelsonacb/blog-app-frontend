import { Card, Form, Input, Button, Avatar, Space, message } from "antd";
import { UserOutlined, MailOutlined, SaveOutlined } from "@ant-design/icons";
import { useAuth } from "../../store/authStore";
import { useState } from "react";

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      await updateProfile(values);
      message.success("Perfil actualizado correctamente");
    } catch (error) {
      message.error("Error al actualizar el perfil");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px", maxWidth: 600, margin: "0 auto" }}>
      <Card title="Mi Perfil" variant="borderless">
        <Space
          direction="vertical"
          style={{ width: "100%", textAlign: "center" }}
          size="large"
        >
          <Avatar size={100} icon={<UserOutlined />} src={user?.name} />
          <h3>{user?.name}</h3>
          <p style={{ color: "#666" }}>{user?.email}</p>
        </Space>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            name: user?.name,
            email: user?.email,
          }}
          style={{ marginTop: "24px" }}
        >
          <Form.Item
            label="Nombre Completo"
            name="name"
            rules={[{ required: true, message: "Por favor ingresa tu nombre" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Tu nombre" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Por favor ingresa tu email" },
              { type: "email", message: "Email no válido" },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="tu@email.com" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<SaveOutlined />}
              block
            >
              Actualizar Perfil
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Profile;
