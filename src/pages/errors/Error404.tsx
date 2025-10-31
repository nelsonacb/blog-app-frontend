import { Result, Button, Card } from "antd";
import { HomeOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";

export const Error404 = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#f0f2f5",
      }}
    >
      <Card style={{ maxWidth: 500, textAlign: "center" }}>
        <Result
          status="404"
          title="404"
          subTitle="Lo sentimos, la página que visitaste no existe."
          extra={[
            <Button
              type="primary"
              key="home"
              icon={<HomeOutlined />}
              onClick={() => navigate("/")}
            >
              Ir al Inicio
            </Button>,
            <Button
              key="back"
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(-1)}
            >
              Volver Atrás
            </Button>,
          ]}
        />
      </Card>
    </div>
  );
};

export default Error404;
