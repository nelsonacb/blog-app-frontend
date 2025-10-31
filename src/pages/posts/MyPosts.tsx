import { Card, Table, Button, Space, Tag, message } from "antd";
import {
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useState } from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  status: string;
  created_at: string;
}

export const MyPosts = () => {
  const [loading, setLoading] = useState(false);

  // Datos de ejemplo - posts del usuario actual
  const myPosts: Post[] = [
    {
      id: 1,
      title: "Mi experiencia con React",
      content: "Compartiendo lo que aprendí...",
      status: "published",
      created_at: "2024-01-15",
    },
    {
      id: 2,
      title: "Borrador: Guía de TypeScript",
      content: "En proceso de escritura...",
      status: "draft",
      created_at: "2024-01-14",
    },
    {
      id: 3,
      title: "Tutorial de Zustand",
      content: "Gestión de estado simple...",
      status: "published",
      created_at: "2024-01-10",
    },
  ];

  const columns = [
    {
      title: "Título",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Estado",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status === "published" ? "green" : "orange"}>
          {status === "published" ? "Publicado" : "Borrador"}
        </Tag>
      ),
    },
    {
      title: "Fecha",
      dataIndex: "created_at",
      key: "created_at",
    },
    {
      title: "Acciones",
      key: "actions",
      render: (record: Post) => (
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
    message.info(`Eliminar mi post ${id} - Funcionalidad en desarrollo`);
  };

  const handleCreate = () => {
    message.info("Crear nuevo post - Funcionalidad en desarrollo");
  };

  return (
    <div style={{ padding: "24px" }}>
      <Card
        title="Mis Posts"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
            Nuevo Post
          </Button>
        }
      >
        <Table
          columns={columns}
          dataSource={myPosts}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default MyPosts;
