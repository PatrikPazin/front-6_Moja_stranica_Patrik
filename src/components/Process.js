import { Link } from 'react-router-dom';
import { koraci } from '../data';

function Process() {
  return (
    <section className="container py-5">
      <h2 className="h2 mb-4 text-center naslov-sekcije">Postupak</h2>

      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-4">
          <ol className="list-unstyled mb-0">
            {koraci.map((k, i) => (
              <li
                key={k.naslov}
                className={"korak position-relative" + (i === koraci.length - 1 ? " korak-zadnji" : "")}
              >
                <div className="korak-traka" aria-hidden="true">
                  <span className="korak-broj">{i + 1}</span>
                </div>

                <div className="card">
                  <div className="card-body">
                    <h2 className="h6 mb-2">
                      {k.to
                        ? <Link to={k.to} className="card-title naslov-link d-inline-block mb-0">{k.naslov}</Link>
                        : <span className="card-title d-inline-block mb-0">{k.naslov}</span>}
                    </h2>
                    <p className="card-text small text-secondary mb-0">{k.opis}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Process;
