// src/components/Loader.jsx
import CircularText from './CircularText';
import '../styles/loader.css';

export default function Loader({ done = false }) {
  return (
    <div className={`kk-loader ${done ? 'kk-loader--hide' : ''}`}>
      <div className="kk-loader__ring">
        <CircularText
          text={'KREATIVE•KORNER•KREATIVE•KORNER•'}
          radius={120}
          fontSize={16}
          spinDuration={18}
          onHover="speedUp"
        />
        <div className="kk-logo-dot" aria-hidden />
      </div>
      <p className="kk-loader__tag">Documenting Urban Culture</p>
    </div>
  );
}
