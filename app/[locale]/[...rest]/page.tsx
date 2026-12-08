import NotFound from '../not-found';

/**
 * Each language's 404 page. The static export writes it to <locale>/404.html, and public/.htaccess
 * serves that file for any unknown address in that language. It renders the not-found body
 * directly: calling notFound() here would export an empty error shell instead.
 */
export const generateStaticParams = () => [{ rest: ['404'] }];

export { metadata } from '../not-found';

export default NotFound;
