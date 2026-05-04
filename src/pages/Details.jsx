import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Base_url, IMAGE_URL } from "../components/Config";

const styles = {
  page: {
    fontFamily: "'Segoe UI', sans-serif",
    fontSize: 14,
    color: "#222",
    background: "#fff",
    maxWidth: 1100,
    margin: "0 auto",
    padding: "12px 16px 40px",
  },
  breadcrumb: {
    fontSize: 12,
    color: "#888",
    marginBottom: 8,
    display: "flex",
    alignItems: "center",
    gap: 4,
    flexWrap: "wrap",
  },
  breadLink: { color: "#1a73e8", cursor: "pointer" },
  breadSep: { color: "#aaa" },
  breadCurrent: { color: "#555" },
  title: {
    fontSize: 20,
    fontWeight: 600,
    margin: "0 0 16px",
    lineHeight: 1.3,
  },

  /* MAIN GRID */
  mainGrid: {
    display: "flex",
    gap: 32,
    alignItems: "flex-start",
    marginBottom: 32,
  },

  /* GALLERY */
  gallerySection: {
    display: "flex",
    gap: 10,
    flexShrink: 0,
  },
  thumbColumn: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 4,
    overflow: "hidden",
    background: "#f5f5f5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    flexShrink: 0,
    transition: "border 0.15s",
  },
  thumbImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  thumbPlaceholder: {
    width: "100%",
    height: "100%",
    background: "#e0e0e0",
  },
  mainImageBox: {
    width: 340,
    height: 300,
    border: "2px solid #1a73e8",
    borderRadius: 4,
    overflow: "hidden",
    background: "#fafafa",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  mainImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  mainImagePlaceholder: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },

  /* RIGHT INFO */
  infoSection: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
  },
  priceLabel: {
    fontSize: 12,
    color: "#888",
    marginBottom: 2,
  },
  price: {
    fontSize: 28,
    fontWeight: 700,
    color: "#111",
    marginBottom: 16,
  },
  optionSection: { marginBottom: 14 },
  optionLabel: {
    fontSize: 12,
    color: "#666",
    display: "block",
    marginBottom: 6,
  },
  optionRow: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
  },
  optionBtn: {
    padding: "5px 14px",
    border: "1px solid #ccc",
    borderRadius: 3,
    background: "#fff",
    cursor: "pointer",
    fontSize: 13,
    color: "#333",
    transition: "all 0.15s",
  },
  optionBtnActive: {
    border: "1px solid #1a73e8",
    background: "#e8f0fe",
    color: "#1a73e8",
    fontWeight: 600,
  },
  qtyRow: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ccc",
    borderRadius: 3,
    width: "fit-content",
  },
  qtyBtn: {
    width: 32,
    height: 32,
    border: "none",
    background: "none",
    cursor: "pointer",
    fontSize: 18,
    color: "#555",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyValue: {
    width: 36,
    textAlign: "center",
    fontSize: 14,
    fontWeight: 500,
    borderLeft: "1px solid #ccc",
    borderRight: "1px solid #ccc",
    height: 32,
    lineHeight: "32px",
  },
  colorRow: { display: "flex", gap: 6 },
  colorBtn: {
    width: 34,
    height: 22,
    border: "none",
    borderRadius: 3,
    cursor: "pointer",
  },
  cartBtn: {
    marginTop: 8,
    padding: "10px 28px",
    background: "#1a73e8",
    color: "#fff",
    border: "none",
    borderRadius: 3,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    letterSpacing: 0.5,
    alignSelf: "flex-start",
  },

  /* TABS */
  tabsBar: {
    display: "flex",
    borderBottom: "2px solid #e0e0e0",
    marginBottom: 24,
  },
  tabBtn: {
    padding: "10px 18px",
    border: "none",
    background: "none",
    cursor: "pointer",
    fontSize: 13,
    color: "#555",
    borderBottom: "2px solid transparent",
    marginBottom: -2,
    whiteSpace: "nowrap",
  },
  tabBtnActive: {
    color: "#1a73e8",
    borderBottom: "2px solid #1a73e8",
    fontWeight: 600,
  },

  /* CONTENT */
  tabContent: { lineHeight: 1.65 },
  sectionTitle: { fontSize: 18, fontWeight: 600, margin: "0 0 12px" },
  descText: { fontSize: 13, color: "#444", marginBottom: 14 },
  subTitle: { fontSize: 14, fontWeight: 600, margin: "16px 0 8px" },
  featureList: {
    margin: "0 0 12px",
    paddingLeft: 20,
    fontSize: 13,
    color: "#444",
    lineHeight: 1.7,
  },
  stepList: {
    margin: "0 0 12px",
    paddingLeft: 20,
    fontSize: 13,
    color: "#444",
    lineHeight: 1.8,
  },

  /* CHARACTERISTICS TABLE */
  charTable: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  trEven: { background: "#fafafa" },
  trOdd: { background: "#fff" },
  tdLabel: {
    padding: "7px 12px",
    color: "#555",
    width: "40%",
    borderBottom: "1px solid #f0f0f0",
  },
  tdValue: {
    padding: "7px 12px",
    color: "#111",
    fontWeight: 500,
    borderBottom: "1px solid #f0f0f0",
  },
};

export default function Details() {
  const { todosId } = useParams();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [quantity, setQuantity] = useState(1);
  const [selectedThickness, setSelectedThickness] = useState(50);
  const [selectedPack, setSelectedPack] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  async function getTodosById() {
    try {
      setLoading(true);
      const { data } = await axios.get(`${Base_url}/${todosId}`);
      setTodo(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTodosById();
  }, []);

  // Пока данные не загружены — показываем лоадер
  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 200, color: "#888" }}>
        Загрузка...
      </div>
    );
  }

  // Если данных нет совсем
  if (!todo) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 200, color: "#888" }}>
        Товар не найден
      </div>
    );
  }

  // Массив изображений из API (todo.images = [{imageName: "..."}, ...])
  // Безопасная проверка на null/undefined
  const images = Array.isArray(todo.images) ? todo.images : [];
  // Всегда показываем минимум 5 слотов для миниатюр
  const THUMB_COUNT = Math.max(images.length, 5);
  const thumbItems = Array.from({ length: THUMB_COUNT }, (_, i) => images[i] || null);

  const thicknessOptions = [50, 100, 150, 200];
  const packOptions = [0, 20, 30, 40];
  const colorOptions = [
    { bg: "#a8c8e8" },
    { bg: "#f5a0a0" },
    { bg: "#90d090" },
    { bg: "#f5c842" },
  ];

  const tabs = [
    { key: "description", label: "Описание товара" },
    { key: "characteristics", label: "Характеристики" },
    { key: "related", label: "С этим товаром покупают" },
    { key: "similar", label: "Похожие товары" },
  ];

  const characteristics = [
    { label: "Площадь пачки/упаковки (м²)", value: todo.area ?? "5" },
    { label: "Толщина (мм)", value: todo.thickness ?? "50" },
    { label: "Плотность (кг/м³)", value: todo.density ?? "22" },
    { label: "Горючесть", value: todo.flammability ?? "Негорючий" },
    { label: "Коэффициент теплопроводности (Вт/мК)", value: todo.heatCoeff ?? "0.036" },
    { label: "Место использования", value: todo.usagePlace ?? "Внутреннее" },
    { label: "Назначение", value: todo.purpose ?? "Каркасная стена, Стена пола" },
    { label: "Длина (м)", value: todo.length ?? "1" },
    { label: "Ширина (м)", value: todo.width ?? "0.6" },
    { label: "Объём (м³)", value: todo.volume ?? "0.3" },
    { label: "Кол-во в пачке (шт)", value: todo.countInPack ?? "8.3" },
    { label: "Финансовый материал", value: todo.material ?? "Стекловата" },
    { label: "Тип продукции", value: todo.productType ?? "Минеральная вата" },
    { label: "Количество утеплителя за (м²)", value: todo.insulationPerM2 ?? "50" },
  ];

  const currentImg = thumbItems[selectedImage];

  return (
    <div style={styles.page}>
      {/* Breadcrumb */}
      <div style={styles.breadcrumb}>
        <span style={styles.breadLink}>Главная</span>
        <span style={styles.breadSep}>›</span>
        <span style={styles.breadLink}>Интернет</span>
        <span style={styles.breadSep}>›</span>
        <span style={styles.breadLink}>Утеплительные материалы</span>
        <span style={styles.breadSep}>›</span>
        <span style={styles.breadCurrent}>
          {todo.name || "Утеплитель ТеплоKnauf Стена плита 50 мм 6 м²"}
        </span>
      </div>

      {/* Title */}
      <h1 style={styles.title}>
        {todo.name || "Утеплитель ТеплоKnauf Стена плита 50 мм 6 м²"}
      </h1>

      {/* ── MAIN GRID ── */}
      <div style={styles.mainGrid}>

        {/* LEFT: Multi-photo gallery */}
        <div style={styles.gallerySection}>

          {/* Thumbnail column (left side) */}
          <div style={styles.thumbColumn}>
            {thumbItems.map((img, i) => (
              <div
                key={i}
                onClick={() => img && setSelectedImage(i)}
                style={{
                  ...styles.thumb,
                  border:
                    selectedImage === i
                      ? "2px solid #1a73e8"
                      : "2px solid #e0e0e0",
                  cursor: img ? "pointer" : "default",
                  opacity: img ? 1 : 0.35,
                }}
              >
                {img ? (
                  <img
                    src={`${IMAGE_URL}${img.imageName}`}
                    alt={`фото ${i + 1}`}
                    style={styles.thumbImg}
                  />
                ) : (
                  <div style={styles.thumbPlaceholder} />
                )}
              </div>
            ))}
          </div>

          {/* Main large image */}
          <div style={styles.mainImageBox}>
            {currentImg ? (
              <img
                src={`${IMAGE_URL}${currentImg.imageName}`}
                alt={todo.name}
                style={styles.mainImage}
              />
            ) : (
              <div style={styles.mainImagePlaceholder}>
                <span style={{ color: "#bbb", fontSize: 13 }}>Нет изображения</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Product options */}
        <div style={styles.infoSection}>
          <span style={styles.priceLabel}>Цена за штуку</span>
          <div style={styles.price}>
            {todo.price
              ? `${Number(todo.price).toLocaleString("ru-RU")} ₽`
              : "1 232 ₽"}
          </div>

          {/* Thickness selector */}
          <div style={styles.optionSection}>
            <span style={styles.optionLabel}>Толщина в мм</span>
            <div style={styles.optionRow}>
              {thicknessOptions.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedThickness(t)}
                  style={{
                    ...styles.optionBtn,
                    ...(selectedThickness === t ? styles.optionBtnActive : {}),
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity counter */}
          <div style={styles.optionSection}>
            <span style={styles.optionLabel}>Кол-во в упаковке</span>
            <div style={styles.qtyRow}>
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={styles.qtyBtn}
              >
                −
              </button>
              <span style={styles.qtyValue}>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                style={styles.qtyBtn}
              >
                +
              </button>
            </div>
          </div>

          {/* Pack options */}
          <div style={styles.optionSection}>
            <div style={styles.optionRow}>
              {packOptions.map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPack(p)}
                  style={{
                    ...styles.optionBtn,
                    ...(selectedPack === p ? styles.optionBtnActive : {}),
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Color swatches */}
          <div style={styles.optionSection}>
            <span style={styles.optionLabel}>Цвет</span>
            <div style={styles.colorRow}>
              {colorOptions.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(i)}
                  style={{
                    ...styles.colorBtn,
                    background: c.bg,
                    outline:
                      selectedColor === i
                        ? "2px solid #1a73e8"
                        : "2px solid transparent",
                    outlineOffset: 2,
                  }}
                />
              ))}
            </div>
          </div>

          <button style={styles.cartBtn}>В КОРЗИНУ</button>
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={styles.tabsBar}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              ...styles.tabBtn,
              ...(activeTab === tab.key ? styles.tabBtnActive : {}),
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── TAB CONTENT ── */}
      <div style={styles.tabContent}>

        {activeTab === "description" && (
          <div>
            <h2 style={styles.sectionTitle}>Описание</h2>
            <p style={styles.descText}>
              {todo.description ||
                "Минеральный утеплитель ТеплоKNAUF Стена Extra разработан специально для теплоизоляции наружных каркасных стен. Изготовлен из «щадящих» профилей, его состав не содержит формальдегидов и вредных смол — это безопасный материал. Он не вызывает зуда при контакте с кожей. Без вредных запахов. Утеплитель ТеплоKNAUF Стена Extra можно применять для детских комнат и сырых помещений."}
            </p>

            <h3 style={styles.subTitle}>Особенности:</h3>
            <ul style={styles.featureList}>
              <li>Проста и удобство в работе: материал легко режется, обладает малым весом</li>
              <li>Благодаря структуре и плотности держится в конструкции, не падая и не оседая</li>
              <li>Толщина утеплителя — 50 мм. Размер плиты удобен для стандартного каркасного шага</li>
              <li>Длина одного листа — 1 000 мм</li>
              <li>Упаковка содержит на 11% больше утеплителя, чем аналогичная упаковка обычной изоляции</li>
              <li>Допускается как ответственное профессиональное применение</li>
              <li>Материал не выделяет дым при нагреве</li>
              <li>Производится в России</li>
            </ul>

            <h3 style={styles.subTitle}>Способ установки при утеплении наружных каркасных стен:</h3>
            <ol style={styles.stepList}>
              <li>Для физической утепления рекомендуется монтировать «насос» с шагом между стойками — 990 мм в свету.</li>
              <li>Утеплитель устанавливается в каркас с натягом не менее 10–15 мм. Если каркас металлический, следует аккуратно завести утеплитель. Каждый последующий слой необходимо укладывать с перехлёстом швов.</li>
              <li>Допустимо задание зазора между последующими слоями монтажа. Снаружи рекомендуется применять специальную ветрозащитную ленту.</li>
              <li>Монтаж внешней стороны фасада следует выполнять по принципу вентилируемого фасада.</li>
              <li>Устанавливается пароизоляционная плёнка с внутренней стороны. Она крепится строительным степлером к деревянным или металлическим стойкам.</li>
            </ol>
          </div>
        )}

        {activeTab === "characteristics" && (
          <div>
            <h2 style={styles.sectionTitle}>Характеристики</h2>
            <table style={styles.charTable}>
              <tbody>
                {characteristics.map((c, i) => (
                  <tr key={i} style={i % 2 === 0 ? styles.trEven : styles.trOdd}>
                    <td style={styles.tdLabel}>{c.label}</td>
                    <td style={styles.tdValue}>{c.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "related" && (
          <p style={{ color: "#888", fontSize: 13 }}>Нет связанных товаров.</p>
        )}

        {activeTab === "similar" && (
          <p style={{ color: "#888", fontSize: 13 }}>Нет похожих товаров.</p>
        )}
      </div>
    </div>
  );
}