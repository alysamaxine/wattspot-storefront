import { fetchProducts, fetchProductById } from "./CatalogModel.js";

const { useState, useEffect, useCallback } = React;

export function enrichProduct(row) {
  return {
    ...row,
    isLowStock: row.stock > 0 && row.stock <= 2,
    isSoldOut: row.stock === 0,
  };
}

export function useCatalogViewModel() {
  const [screen, setScreen] = useState("home"); // "home" | "list" | "detail"
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // List & Home state: "loading" | "empty" | "error" | "ready"
  const [listStatus, setListStatus] = useState("loading");
  const [items, setItems] = useState([]);
  const [listError, setListError] = useState("");

  // Detail state: "loading" | "empty" | "error" | "ready"
  const [selectedId, setSelectedId] = useState(null);
  const [detailStatus, setDetailStatus] = useState("loading");
  const [selectedItem, setSelectedItem] = useState(null);
  const [detailError, setDetailError] = useState("");

  const loadList = useCallback(async () => {
    setListStatus("loading");
    setListError("");
    try {
      const rows = await fetchProducts({ search, category });
      const enriched = rows.map(enrichProduct);
      setItems(enriched);
      setListStatus(enriched.length === 0 ? "empty" : "ready");
    } catch (err) {
      setListError(err.message || "Network error while loading slots.");
      setListStatus("error");
    }
  }, [search, category]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const openDetail = useCallback(async (id) => {
    setSelectedId(id);
    setScreen("detail");
    setDetailStatus("loading");
    setDetailError("");
    setSelectedItem(null);
    try {
      const row = await fetchProductById(id);
      if (!row) {
        setDetailStatus("empty");
      } else {
        setSelectedItem(enrichProduct(row));
        setDetailStatus("ready");
      }
    } catch (err) {
      setDetailError(err.message || "Network error while loading slot.");
      setDetailStatus("error");
    }
  }, []);

  const resetFilters = useCallback(() => {
    setSearch("");
    setCategory("all");
  }, []);

  return {
    screen,
    setScreen,
    search,
    setSearch,
    category,
    setCategory,
    listStatus,
    items,
    listError,
    reloadList: loadList,
    resetFilters,
    selectedId,
    detailStatus,
    selectedItem,
    detailError,
    openDetail,
    retryDetail: () => openDetail(selectedId),
  };
}
