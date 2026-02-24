import Navigation from '../components/Navigation';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gray-50">
        <Component {...pageProps} />
      </main>
    </>
  );
}

export default MyApp;
