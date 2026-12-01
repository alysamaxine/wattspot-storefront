const useCatalogViewModel = window.useCatalogViewModel;

function formatPeso(amount) {
  return `₱${Number(amount).toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;
}

function StatusBanner({ title, message, onRetry, retryLabel = "Retry" }) {
  return (
    <div className="state-box" role="status">
      <h3>{title}</h3>
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          {retryLabel}
        </button>
      )}
    </div>
  );
}

function ProductCard({ item, onSelect }) {
  return (
    <article className="card">
      <div className="card-top">
        <span className="pill">{item.category}</span>
        {item.isLowStock && <span className="badge badge-warn">Low stock ({item.stock} left)</span>}
        {item.isSoldOut && <span className="badge badge-out">Sold out</span>}
      </div>
      <h3>{item.name}</h3>
      <p className="sku">SKU: {item.sku}</p>
      <div className="card-footer">
        <div>
          <strong className="price">{formatPeso(item.price)}</strong>
          <span className="stock-text">{item.stock} slots open</span>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onSelect(item.id)}
        >
          View details
        </button>
      </div>
    </article>
  );
}

function App() {
  const vm = useCatalogViewModel();

  return (
    <div className="shell">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => vm.setScreen("home")}>
          WattSpot
        </button>
        <nav className="nav">
          <button
            type="button"
            className={vm.screen === "home" ? "nav-btn active" : "nav-btn"}
            onClick={() => vm.setScreen("home")}
          >
            Home
          </button>
          <button
            type="button"
            className={vm.screen === "list" ? "nav-btn active" : "nav-btn"}
            onClick={() => vm.setScreen("list")}
          >
            Browse Slots
          </button>
        </nav>
      </header>

      <main className="main">
        {vm.screen === "home" && (
          <section>
            <div className="hero">
              <p className="eyebrow">Metro Manila EV Charging</p>
              <h1>Book a specific charger for the exact window your car needs.</h1>
              <p className="sub">
                Live slot packages across Quezon City, BGC, Makati, and Ortigas—backed by real-time slot locks.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => vm.setScreen("list")}
              >
                Browse All Charging Slots
              </button>
            </div>

            <h2 className="section-title">Featured Charging Hubs</h2>
            {vm.listStatus === "loading" && (
              <StatusBanner title="Loading featured hubs..." message="Fetching live charging slots from Supabase." />
            )}
            {vm.listStatus === "error" && (
              <StatusBanner title="Could not load hubs" message={vm.listError} onRetry={vm.reloadList} />
            )}
            {vm.listStatus === "empty" && (
              <StatusBanner title="No featured slots right now" message="Check back soon or browse all slots." />
            )}
            {vm.listStatus === "ready" && (
              <div className="grid">
                {vm.items.slice(0, 3).map((item) => (
                  <ProductCard key={item.id} item={item} onSelect={vm.openDetail} />
                ))}
              </div>
            )}
          </section>
        )}

        {vm.screen === "list" && (
          <section>
            <div className="list-header">
              <h1>Available Charging Slots</h1>
              <div className="filters">
                <label className="sr-only" htmlFor="search-input">Search hub</label>
                <input
                  id="search-input"
                  type="search"
                  placeholder="Search hub (e.g. Katipunan, BGC)..."
                  value={vm.search}
                  onChange={(e) => vm.setSearch(e.target.value)}
                />
                <label className="sr-only" htmlFor="cat-select">Filter charger type</label>
                <select
                  id="cat-select"
                  value={vm.category}
                  onChange={(e) => vm.setCategory(e.target.value)}
                >
                  <option value="all">All charger types</option>
                  <option value="fast-dc">Fast DC</option>
                  <option value="ac-standard">AC Standard</option>
                  <option value="ac-overnight">AC Overnight</option>
                </select>
              </div>
            </div>

            {vm.listStatus === "loading" && (
              <StatusBanner title="Loading slots..." message="Querying Supabase for matching charging slots." />
            )}
            {vm.listStatus === "error" && (
              <StatusBanner title="Failed to load slots" message={vm.listError} onRetry={vm.reloadList} />
            )}
            {vm.listStatus === "empty" && (
              <StatusBanner
                title="No matching charging slots"
                message={`No slots matched "${vm.search || "your filter"}" in category "${vm.category}".`}
                onRetry={vm.resetFilters}
                retryLabel="Clear filters"
              />
            )}
            {vm.listStatus === "ready" && (
              <div className="grid">
                {vm.items.map((item) => (
                  <ProductCard key={item.id} item={item} onSelect={vm.openDetail} />
                ))}
              </div>
            )}
          </section>
        )}

        {vm.screen === "detail" && (
          <section>
            <button type="button" className="back-link" onClick={() => vm.setScreen("list")}>
              ← Back to Browse
            </button>

            {vm.detailStatus === "loading" && (
              <StatusBanner title="Loading slot details..." message={`Fetching slot #${vm.selectedId} from Supabase.`} />
            )}
            {vm.detailStatus === "error" && (
              <StatusBanner title="Could not load slot" message={vm.detailError} onRetry={vm.retryDetail} />
            )}
            {vm.detailStatus === "empty" && (
              <StatusBanner
                title="Charging slot not found"
                message={`No slot exists with ID "${vm.selectedId}".`}
                onRetry={() => vm.setScreen("list")}
                retryLabel="Return to catalog"
              />
            )}
            {vm.detailStatus === "ready" && vm.selectedItem && (
              <div className="detail-card">
                <div className="card-top">
                  <span className="pill">{vm.selectedItem.category}</span>
                  {vm.selectedItem.isLowStock && (
                    <span className="badge badge-warn">Low stock ({vm.selectedItem.stock} left)</span>
                  )}
                  {vm.selectedItem.isSoldOut && <span className="badge badge-out">Sold out</span>}
                </div>
                <h1>{vm.selectedItem.name}</h1>
                <p className="sku">SKU: {vm.selectedItem.sku} · Slot ID #{vm.selectedItem.id}</p>
                <p className="detail-price">{formatPeso(vm.selectedItem.price)}</p>
                <p className="detail-stock">
                  Availability: <strong>{vm.selectedItem.stock} open bays</strong>
                </p>

                <button
                  type="button"
                  className={vm.selectedItem.isSoldOut ? "btn btn-disabled" : "btn btn-primary"}
                  disabled={vm.selectedItem.isSoldOut}
                  onClick={() => alert(`Reserved ${vm.selectedItem.name}! (Checkout opens in Finals)`)}
                >
                  {vm.selectedItem.isSoldOut ? "Sold Out — No Open Bays" : "Reserve This Charging Slot"}
                </button>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

window.App = App;