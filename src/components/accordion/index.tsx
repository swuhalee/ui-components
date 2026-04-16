import cx from './cx';
import Accordion1 from './r_v1'
import Accordion2 from './r_v2';
import Accordion3 from './r_v3';

const Accordions = () => {
  return (
    <div className={cx('Accordions')}>
        <h2>아코디언</h2>
        <Accordion1 />
        <Accordion2 />
        <Accordion3 />
    </div>
  )
}

export default Accordions
