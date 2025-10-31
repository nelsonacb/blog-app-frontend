import { Card, Row, Col, Statistic, Button, Space } from "antd";
import {
  UserOutlined,
  FileTextOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ marginBottom: "24px" }}>Dashboard Principal</h1>

      <Row gutter={[16, 16]} style={{ marginBottom: "24px" }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total de Posts"
              value={45}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Mis Posts"
              value={12}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Usuarios" value={8} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Roles" value={3} prefix={<UserOutlined />} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Acciones Rápidas" bordered={false}>
            <Space direction="vertical" style={{ width: "100%" }}>
              <Button
                type="primary"
                block
                onClick={() => navigate("/posts")}
                icon={<FileTextOutlined />}
              >
                Ver Todos los Posts
              </Button>
              <Button
                block
                onClick={() => navigate("/my-posts")}
                icon={<FileTextOutlined />}
              >
                Mis Posts
              </Button>
              <Button
                block
                onClick={() => navigate("/users")}
                icon={<TeamOutlined />}
              >
                Gestionar Usuarios
              </Button>
              <Button
                block
                onClick={() => navigate("/profile")}
                icon={<UserOutlined />}
              >
                Mi Perfil
              </Button>
            </Space>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title="Actividad Reciente" bordered={false}>
            <div style={{ color: "#666" }}>
              <p>✓ Nuevo post creado hoy</p>
              <p>✓ Usuario registrado esta semana</p>
              <p>✓ Perfil actualizado recientemente</p>
              <p>🔜 Próximas características...</p>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Home;
