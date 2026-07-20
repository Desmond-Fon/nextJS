import { Suspense } from 'react';
import TopNav from '../components/TopNav'
import Product from './component/Product';
import Loading from '../profile/loading';


function Settings() {
  return (
    <Suspense fallback={<Loading />}>
      <div>
        <TopNav title="Settings" />

        <Product />
      </div>
    </Suspense>
  );
}

export default Settings;