import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  Typography,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CircleIcon from "@mui/icons-material/Circle";
import OrderActionsCard from "../Components/TopCard";
import SouthEastRoundedIcon from "@mui/icons-material/SouthEastRounded";

type SmallCard = {
  brandName: string;
  brandCategory: string;
  detailsLink: string;
};

type ClientCard = {
  company: string;
  startDate: string;
  endDate: string;
  cards: SmallCard[];
};

type CostsCard = {
  spent: number;
  discount: number;
  budget: number;
  budgetLeft: number;
  addSpaces: number;
  services: number;
};

type DemoCard = {
  potentialReach: number;
  totalReach: number;
  genderM: number;
  traffic: number;
  genX: number;
  genZ: number;
  GenAlpha: number;
  genMill: number;
};

type Visuals = {
  imageUrl: string;
  status: "approved" | "pending" | "rejected";
};

const visualsData: Visuals[] = [
  { imageUrl: "/src/assets/images/1.png", status: "approved" },
  { imageUrl: "/src/assets/images/2.png", status: "pending" },
  { imageUrl: "/src/assets/images/3.png", status: "rejected" },
  { imageUrl: "/src/assets/images/4.png", status: "rejected" },
  { imageUrl: "/src/assets/images/5.png", status: "approved" },
];

const clientCardData: ClientCard = {
  company: "L'OREAL",
  startDate: "01.07.2024",
  endDate: "31.07.2024",
  cards: [
    {
      brandName: "Elseve",
      brandCategory: "Cosmetics & Toiletries",
      detailsLink: "#",
    },
    {
      brandName: "Elseve",
      brandCategory: "Cosmetics & Toiletries",
      detailsLink: "#",
    },
    {
      brandName: "Elseve",
      brandCategory: "Cosmetics & Toiletries",
      detailsLink: "#",
    },
  ],
};

const costCardData: CostsCard = {
  spent: 100000,
  discount: 20,
  budget: 100000,
  budgetLeft: 80000,
  addSpaces: 50000,
  services: 30000,
};

const demoCardData: DemoCard = {
  potentialReach: 3000000,
  totalReach: 1200000,
  genderM: 25,
  traffic: 10000,
  genX: 25,
  genZ: 25,
  GenAlpha: 25,
  genMill: 25,
};

const WorkFlowStyle = {
  p: 3,
  width: "100%",
  height: "auto",
  gap: 2,
  backgroundColor: "#f7f7fb",
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
};

const mainStyle = {
  width: "100%",
  height: "auto",
  gap: 2,
  backgroundColor: "#f7f7fb",
  display: "flex",
  flexDirection: { xs: "column", sm: "column", md: "column", lg: "row" },
  flexWrap: "wrap",
};

const cardStyle = {
  p: 1,
  borderRadius: "16px",
  boxShadow: "0 1px 3px 0 #00000010",
  width: "100%",
  height: "auto",
};

const cardStyleSmall = {
  p: 3,
  borderRadius: "16px",
  boxShadow: "0 1px 3px 0 #00000010",
  width: "100%",
  height: "auto",
};

const smallCardStyle = {
  bgcolor: "grey.50",
  borderRadius: "12px",
  p: 2,
  width: "100%",
  height: "auto",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  boxShadow: 0,
  flex: 1,
};

const cardContentStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 1.5,
};

function Element(props: { title: string; content: string }) {
  return (
    <Box>
      <Typography variant="subtitle2" color="text.secondary">
        {props.title}
      </Typography>
      <Typography variant="h6">{props.content}</Typography>
    </Box>
  );
}

const groupedByStatus = visualsData.reduce<
  Record<Visuals["status"], Visuals[]>
>(
  (acc, item) => {
    (acc[item.status] ||= []).push(item);
    return acc;
  },
  { approved: [], pending: [], rejected: [] }
);

interface NumberWCircleProps {
  color: string;
  text: string | number;
}

const NumberWCircle: React.FC<NumberWCircleProps> = ({ color, text }) => {
  const formattedColor = color.startsWith("#") ? color : `#${color}`;

  return (
    <Typography
      variant="h6"
      sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
    >
      <CircleIcon sx={{ width: 12, height: 12, color: formattedColor }} />
      {text}%
    </Typography>
  );
};

const numberFmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
function Price(value = 77777) {
  return numberFmt.format(value);
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  height: "auto",
  flexWrap: "wrap",
  gap: 3,
};

const OrderPage = () => {
  const [imageExpanded, setImageExpanded] = React.useState<boolean>(false);

  const discounted =
    costCardData.spent - (costCardData.spent * costCardData.discount) / 100;

  return (
    <Box sx={WorkFlowStyle}>
      <OrderActionsCard />
      <Box sx={mainStyle}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            flex: 4,
            height: "auto"
          }}
        >
          <Card sx={cardStyle}>
            <CardContent sx={cardContentStyle}>
              <Typography variant="h6" gutterBottom>
                Client
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  rowGap: 2,
                }}
              >
                <Element title="Company" content={clientCardData.company} />

                <Box>
                  <Element
                    title="Campaign duration"
                    content={`${clientCardData.startDate} - ${clientCardData.endDate}`}
                  />
                </Box>
              </Box>

              <Typography variant="subtitle1" fontWeight="regular" gutterBottom>
                End client ({clientCardData.cards.length})
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  flexDirection: { xs: "column", sm: "column", md: "row" },
                }}
              >
                {clientCardData.cards.map((card, index) => (
                  <Card sx={smallCardStyle} key={index}>
                    <CardContent sx={cardContentStyle}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Brand name
                      </Typography>
                      <Typography variant="h6">{card.brandName}</Typography>

                      <Typography
                        variant="subtitle2"
                        color="text.secondary"
                        sx={{ mt: 1 }}
                      >
                        Industry Category
                      </Typography>
                      <Typography variant="body2">
                        {card.brandCategory}
                      </Typography>

                      <Link
                        style={{ color: "#CC369A" }}
                        href={card.detailsLink}
                        underline="hover"
                        sx={{
                          mt: 2,
                          display: "inline-block",
                          color: "deeppink",
                        }}
                      >
                        View details →
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Card sx={cardStyle}>
            <CardContent sx={cardContentStyle}>
              <Typography variant="h6" gutterBottom>
                Costs
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    md: "repeat(2, 1fr)",
                    bg: "repeat(3, 1fr)",
                  },
                  rowGap: 2,
                }}
              >
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Total spent
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography
                      sx={{
                        textDecoration: "line-through",
                        color: "#6A7384",
                        fontSize: 16,
                      }}
                      variant="h6"
                    >
                      ${Price(costCardData.spent)}
                    </Typography>
                    <Typography variant="h6">${Price(discounted)}</Typography>
                    <Chip
                      color="price"
                      label={`${costCardData.discount}% off`}
                    />
                  </Box>
                </Box>

                <Box sx={{ mr: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Budget
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0 }}>
                    <SouthEastRoundedIcon sx={{ color: "#D4183D" }} />
                    <Typography variant="h6">
                      ${Price(costCardData.budgetLeft)}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ color: "#6A7384", width: "15px" }}
                    >
                      /${Price(costCardData.budget)}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mr: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Ad Spaces/Services
                  </Typography>
                  <Typography variant="h6">
                    ${Price(costCardData.addSpaces)} / $
                    {Price(costCardData.services)}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card sx={cardStyle}>
            <CardContent sx={cardContentStyle}>
              <Typography variant="h6" gutterBottom>
                Demographics
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  rowGap: 2,
                }}
              >
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Potential reach
                  </Typography>
                  <Typography variant="h6">
                    {Price(demoCardData.potentialReach)}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Total reach
                  </Typography>
                  <Typography variant="h6">
                    {Price(demoCardData.totalReach)}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  rowGap: 20,
                }}
              >
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Gender demographics
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <NumberWCircle
                      color={"2B7FFF"}
                      text={demoCardData.genderM}
                    />

                    <NumberWCircle
                      color={"F6339A"}
                      text={100 - demoCardData.genderM}
                    />
                  </Box>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    Daily traffic
                  </Typography>
                  <Typography variant="h6">
                    {Price(demoCardData.traffic)}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  width: "100%",
                }}
              >
                <Box sx={{ width: "100%" }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Generations
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                      rowGap: 2,
                    }}
                  >
                    <NumberWCircle
                      color={"99A1AF"}
                      text={"Gen X " + demoCardData.genX}
                    />
                    <NumberWCircle
                      color={"99A1AF"}
                      text={"Millennials " + demoCardData.genMill}
                    />
                    <NumberWCircle
                      color={"99A1AF"}
                      text={"Gen Z " + demoCardData.genZ}
                    />
                    <NumberWCircle
                      color={"99A1AF"}
                      text={"Gen Alpha " + demoCardData.GenAlpha}
                    />
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            flex: 3,
          }}
        >
          <Card sx={cardStyle}>
            <CardContent sx={cardContentStyle}>
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  flexDirection: { xs: "column", sm: "row" },
                }}
              >
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{ textAlign: "center", mb: 1 }}
                >
                  Key Visuals ({clientCardData.cards.length})
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  gap: 2,
                }}
              >
                <Chip
                  label={`APPROVED (${groupedByStatus.approved.length})`}
                  color="approved"
                  sx={{ mb: 1 }}
                />
                <Chip
                  label={`PENDING (${groupedByStatus.pending.length})`}
                  color="pending"
                  sx={{ mb: 1 }}
                />
                <Chip
                  label={`REJECTED (${groupedByStatus.rejected.length})`}
                  color="rejected"
                  sx={{ mb: 1 }}
                />
              </Box>

              <Box sx={gridStyle}>
                {visualsData.length ? (
                  visualsData.map((visual, index) =>
                    imageExpanded || index < 2 ? (
                      <Box
                        key={index}
                        sx={{
                          borderRadius: 2,
                          position: "relative",
                          flex: 1,
                          height: "auto",
                          objectFit: "cover",
                          aspectRatio: "16/9",
                          overflow: "hidden",
                        }}
                      >
                        <img
                          src={visual.imageUrl}
                          alt={`visual-${index}`}
                          loading="lazy"
                          style={{
                            flex: 1,
                            width: "100%",
                            height: "100%",
                            borderRadius: 8,
                            objectFit: "cover",
                            aspectRatio: "16/9",
                          }}
                        />

                        {(!imageExpanded && index === 1) ||
                        (imageExpanded && index === visualsData.length - 1) ? (
                          <Button
                            onClick={() => setImageExpanded(!imageExpanded)}
                            variant="contained"
                            sx={{
                              position: "absolute",
                              bottom: 5,
                              right: 5,
                              color: "#000",
                              height: "30px",
                              fontWeight: 300,
                              background: "rgba(255, 255, 255, 0.81)",
                              backdropFilter: "blur(4px)",
                            }}
                          >
                            {imageExpanded ? "Show Less" : "Show More"}
                          </Button>
                        ) : null}
                      </Box>
                    ) : null
                  )
                ) : (
                  <Typography variant="body1">No visuals available</Typography>
                )}
              </Box>
            </CardContent>
          </Card>

          <Card sx={cardStyleSmall}>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<DownloadIcon />}
              >
                Download all
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#6A7282",
                  color: "#6A7282",
                  "&:hover": {
                    borderColor: "#6A7282",
                    backgroundColor: "#EFEFF1",
                  },
                }}
                startIcon={<VisibilityIcon />}
              >
                Show all
              </Button>
            </Box>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default OrderPage;
