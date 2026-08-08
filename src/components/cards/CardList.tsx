import { Badge } from "../ui/badge";
import { Card, CardContent, CardFooter, CardTitle } from "../ui/card";

type CardItem = {
  id: string;
  title: string;
  badge: string;
  image: string;
  count: number;
};

export const popularContent: CardItem[] = [
  {
    id: "content-1",
    title: "Social Media Growth",
    badge: "alex_m",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80",
    count: 1248,
  },
  {
    id: "content-2",
    title: "Weekly Blog Views",
    badge: "jane_doe",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80",
    count: 978,
  },
  {
    id: "content-4",
    title: "Podcast Listens",
    badge: "noah_s",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    count: 489,
  },
  {
    id: "content-5",
    title: "Email Open Rate",
    badge: "kate_lee",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    count: 314,
  },
  {
    id: "content-6",
    title: "Social Media Growth",
    badge: "alex_m",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80",
    count: 1248,
  },
  {
    id: "content-7",
    title: "Weekly Blog Views",
    badge: "jane_doe",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80",
    count: 978,
  },
  {
    id: "content-8",
    title: "Podcast Listens",
    badge: "noah_s",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    count: 489,
  },
  {
    id: "content-9",
    title: "Email Open Rate",
    badge: "kate_lee",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    count: 314,
  },
];

export const latestTransactions: CardItem[] = [
  {
    id: "txn-1",
    title: "Payment Received",
    badge: "samuel_k",
    image:
      "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&w=800&q=80",
    count: 1200,
  },
  {
    id: "txn-2",
    title: "Refund Issued",
    badge: "rachel_w",
    image:
      "https://images.unsplash.com/photo-1474631245212-32dc3c8310c6?auto=format&fit=crop&w=800&q=80",
    count: 84,
  },
  {
    id: "txn-3",
    title: "Subscription Renewal",
    badge: "brian_h",
    image:
      "https://images.unsplash.com/photo-1494173853739-c21f58b16055?auto=format&fit=crop&w=800&q=80",
    count: 37,
  },
  {
    id: "txn-4",
    title: "New Order",
    badge: "tina_z",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    count: 58,
  },
  {
    id: "txn-5",
    title: "Invoice Paid",
    badge: "lucy_p",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    count: 211,
  },
  {
    id: "txn-6",
    title: "Payment Received",
    badge: "samuel_k",
    image:
      "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&w=800&q=80",
    count: 1200,
  },
];

const CardList = ({ title }: { title?: string }) => {
  const list =
    title === "popular-content" ? popularContent : latestTransactions;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-5">
        {title || "Latest Transactions"}
      </h2>

      <div className="flex flex-col gap-2">
        {list
          .sort((a, b) => b.count - a.count)
          .slice(0, 7)
          .map((item) => {
            return (
              <Card className="flex flex-row items-center justify-between gap-4 p-1 rounded-sm">
                <div className="flex items-center justify-center w-10 h-10 rounded-full overflow-hidden shrink-0 ml-1 my-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <CardContent className="p-1 flex-1 flex flex-col justify-center">
                  <CardTitle className="text-sm">{item.title}</CardTitle>
                  <Badge
                    className="text-sm text-sidebar-accent p-1"
                    variant="secondary"
                  >
                    {item.badge}
                  </Badge>
                </CardContent>

                <CardFooter className="p-1 border-none">
                  {item.count / 1000}K
                </CardFooter>
              </Card>
            );
          })}
      </div>
    </div>
  );
};

export default CardList;
