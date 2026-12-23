import Container from '../common/Container';
import { config } from '../../utilis/config';

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink py-8 text-center text-sm text-gold-100">
      <Container>
        © {new Date().getFullYear()} {config.appName}. All rights reserved.
      </Container>
    </footer>
  );
}