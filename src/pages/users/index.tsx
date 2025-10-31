import { Card, Table, Button, Space, Tag, message } from "antd";
import {
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  created_at: string;
}

export const Users = () => {
  const [loading, setLoading] = useState(false);

  const users: User[] = [
    {
      id: 1,
      name: "Juan Pérez",
      email: "juan@email.com",
      role: "admin",
      status: "active",
      created_at: "2024-01-01",
    },
    {
      id: 2,
      name: "María García",
      email: "maria@email.com",
      role: "editor",
      status: "active",
      created_at: "2024-01-02",
    },
    {
      id: 3,
      name: "Carlos López",
      email: "carlos@email.com",
      role: "user",
      status: "inactive",
      created_at: "2024-01-03",
    },
  ];

  const columns = [
    {
      title: "Usuario",
      dataIndex: "name",
      key: "name",
      render: (name: string) => (
        <Space>
          <UserOutlined />
          {name}
        </Space>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Rol",
      dataIndex: "role",
      key: "role",
      render: (role: string) => (
        <Tag
          color={
            role === "admin" ? "red" : role === "editor" ? "blue" : "green"
          }
        >
          {role}
        </Tag>
      ),
    },
    {
      title: "Estado",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status === "active" ? "green" : "red"}>
          {status === "active" ? "Activo" : "Inactivo"}
        </Tag>
      ),
    },
    {
      title: "Fecha Registro",
      dataIndex: "created_at",
      key: "created_at",
    },
    {
      title: "Acciones",
      key: "actions",
      render: (record: User) => (
        <Space size="small">
          <Button type="link" icon={<EyeOutlined />} size="small">
            Ver
          </Button>
          <Button type="link" icon={<EditOutlined />} size="small">
            Editar
          </Button>
          <Button
            type="link"
            icon={<DeleteOutlined />}
            size="small"
            danger
            onClick={() => handleDelete(record.id)}
          >
            Eliminar
          </Button>
        </Space>
      ),
    },
  ];

  const handleDelete = (id: number) => {
    message.info(`Eliminar usuario ${id} - Funcionalidad en desarrollo`);
  };

  const handleCreate = () => {
    message.info("Crear nuevo usuario - Funcionalidad en desarrollo");
  };

  return (
    <div style={{ padding: "24px" }}>
      <Card
        title="Gestión de Usuarios"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
            Nuevo Usuario
          </Button>
        }
      >
        <Table
          columns={columns}
          dataSource={users}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default Users;
