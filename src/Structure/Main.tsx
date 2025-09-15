import Header from './Header';
import NoData from '@/icon/noData.svg';
import Child from '../Child';

import styles from './App1.module.css';

export default function Main() {
    console.log(NoData, 'NoDataNoDataNoData');
    return (
        <div>
            <Header />
            <div className={styles.name}>Main</div>
            <Child></Child>
            <NoData />
        </div>
    );
}
