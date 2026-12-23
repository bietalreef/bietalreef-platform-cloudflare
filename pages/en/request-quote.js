// Legacy GET only: do not forward query strings or convert POST into an action.
export async function getServerSideProps({ req, res }) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    return { props: {} };
  }
  res.setHeader('Cache-Control', 'no-store');
  return { redirect: { destination: '/en/weyaak', permanent: false } };
}
export default function LegacyQuotePage() { return null; }
