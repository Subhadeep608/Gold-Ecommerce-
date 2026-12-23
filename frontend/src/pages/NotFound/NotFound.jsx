import { Link } from 'react-router-dom';
import Container from '../../component/common/Container';

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-6xl font-semibold text-gold-700">404</h1>
      <p className="mt-4 text-ink/70">This page could not be found.</p>
      <Link to="/" className="mt-6 inline-block text-gold-700 underline">
        Back to Home
      </Link>
    </Container>
  );
}