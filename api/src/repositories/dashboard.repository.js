const findAllRecords = async (client) => {
  const query = `
    SELECT
        dr.id,
        dr.title,
        dr.category,
        dr.amount,
        dr.record_date,
        o.id AS office_id,
        o.name AS office_name
    FROM dashboard_records dr
    JOIN offices o ON o.id = dr.office_id
    ORDER BY dr.record_date DESC
  `;

  const result = await client.query(query);

  return result.rows;
};

const getChartData = async (client) => {
  const query = `
    SELECT 
        dr.category,
        SUM(dr.amount) AS total_amount,
        COUNT(dr.id) AS total_records
    FROM dashboard_records dr
    GROUP BY dr.category
    ORDER BY dr.category
  `;

  const result = await client.query(query);

  return result.rows;
};

export default { findAllRecords, getChartData };
