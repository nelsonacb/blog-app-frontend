import { Card, Table, Tag, Space, Button, message } from "antd";
import { EyeOutlined, EditOutlined, SafetyOutlined } from "@ant-design/icons";

interface Role {
  id: number;
  name: string;
  permissions: string[];
  users_count: number;
}

export const Roles = () => {
  const roles: Role[] = [
    {
      id: 1,
      name: "Administrador",
      permissions: [
        "users.create",
        "users.edit",
        "users.delete",
        "posts.create",
        "posts.edit",
        "posts.delete",
      ],
      users_count: 1,
    },
    {
      id: 2,
      name: "Editor",
      permissions: ["posts.create", "posts.edit", "posts.delete"],
      users_count: 2,
    },
    {
      id: 3,
      name: "Usuario",
      permissions: ["posts.create", "posts.edit"],
      users_count: 5,
    },
  ];

  const columns = [
    {
      title: "Nombre del Rol",
      dataIndex: "name",
      key: "name",
      render: (name: string) => (
        <Space>
          <SafetyOutlined />
          <strong>{name}</strong>
        </Space>
      ),
    },
    {
      title: "Permisos",
      dataIndex: "permissions",
      key: "permissions",
      render: (permissions: string[]) => (
        <Space wrap>
          {permissions.slice(0, 3).map((permission, index) => (
            <Tag key={index} color="blue">
              {permission}
            </Tag>
          ))}
          {permissions.length > 3 && <Tag>+{permissions.length - 3} más</Tag>}
        </Space>
      ),
    },
    {
      title: "Usuarios",
      dataIndex: "users_count",
      key: "users_count",
      render: (count: number) => <Tag>{count} usuario(s)</Tag>,
    },
    {
      title: "Acciones",
      key: "actions",
      render: (record: Role) => (
        <Space size="small">
          <Button type="link" icon={<EyeOutlined />} size="small">
            Ver
          </Button>
          <Button type="link" icon={<EditOutlined />} size="small">
            Editar
          </Button>
        </Space>
      ),
    },
  ];

  const handleEdit = (role: Role) => {
    message.info(`Editar rol: ${role.name} - Funcionalidad en desarrollo`);
  };

  return (
    <div style={{ padding: "24px" }}>
      <Card title="Gestión de Roles y Permisos">
        <Table
          columns={columns}
          dataSource={roles}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          onRow={(record) => ({
            onDoubleClick: () => handleEdit(record),
          })}
        />
      </Card>
    </div>
  );
};

export default Roles;
