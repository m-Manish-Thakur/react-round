import { DesktopEnvironment } from "@/components/desktop-environment";

export default function Page() {
  return <DesktopEnvironment />;
}

// customers
// | id | name    |
// | -- | ------- |
// | 1  | Alice   |
// | 2  | Bob     |
// | 3  | Charlie |

// orders
// id	customer_id	amount	status	created_at
// 201	1	100	completed	2024-01-01
// 202	1	150	completed	2024-01-10
// 203	2	200	completed	2024-01-15
// 204	2	50	cancelled	2024-01-20
// 205	3	75	completed	2024-01-25

// for completed orders only,
// return:
// customer name
// total number of orders
// total spent
// Sort by total spent descending

// SELECT c.name as customer_name, count(o.id) AS num_oders, sum(o.spends) as spends
// FROM cutomers c
// INNER JOIN orders o
// on o.customer_id = c.id
// GROUP BY c.id
// ORDER BY spends DESC;
