import { ThemeProvider } from './ThemeProvider';
import { Header } from './Header';
import { Content } from './Content';
 function Main() {
  return (
    <ThemeProvider>
      <Header />
      <Content />
    </ThemeProvider>
  );
}

export default Main;