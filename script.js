// Kimya 1. Dönem 2. Ortak Yazılı Sınav – Senaryo 1 Konuları
const kimyaKonulari = {
    kim1114: {
        kod: "KİM.11.1.4 • Enerji",
        soru: "1 Soru",
        baslik: "Standart Oluşum Entalpisi",
        kazanim: "Kimyasal tepkimelerin standart tepkime entalpilerini standart oluşum entalpi verilerini kullanarak tahmin edebilme.",
        icerik: `
            <div class="not-bolum">
                <h3>1. Standart Şartlar ve Tanım</h3>
                <ul class="not-madde-listesi">
                    <li><strong>Standart şartlar:</strong> <span class="mat">25 °C (298 K)</span> sıcaklık ve <span class="mat">1 atm</span> basınçtır (çözeltilerde derişim <span class="mat">1 M</span>). <span class="mat">0 °C</span> ve <span class="mat">1 atm</span> olan Normal Şartlar Altında (NŞA) ile karıştırılmamalıdır.</li>
                    <li><strong>Standart molar oluşum entalpisi (<span class="mat">ΔH°<sub>ol</sub></span>):</strong> Standart şartlarda <strong>1 mol bileşiğin</strong>, kendi <strong>en kararlı elementlerinden</strong> oluşması sırasındaki ısı (entalpi) değişimidir. Birimi <span class="mat">kJ/mol</span>'dür.</li>
                    <li>Bir tepkimenin ısısının standart oluşum entalpisi sayılabilmesi için iki şart aynı anda sağlanmalıdır: <strong>(1)</strong> Ürün <strong>1 mol bileşik</strong> olmalı, <strong>(2)</strong> Girenlerin tamamı elementlerin <strong>en kararlı hâlleri</strong> olmalıdır.</li>
                </ul>
            </div>

            <div class="not-bolum">
                <h3>2. Oluşum Entalpisi Kontrol Tablosu</h3>
                <div class="tablo-sarici">
                    <table class="not-tablo">
                        <thead>
                            <tr>
                                <th>Tepkime</th>
                                <th>Durum</th>
                                <th>Nedeni</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><span class="mat">C(grafit) + O<sub>2</sub>(g) → CO<sub>2</sub>(g)</span></td>
                                <td class="durum-ok">✓ Oluşum</td>
                                <td>1 mol bileşik, en kararlı elementlerinden oluşmuştur.</td>
                            </tr>
                            <tr>
                                <td><span class="mat">CO(g) + <span class="kesir"><span class="pay">1</span><span class="payda">2</span></span> O<sub>2</sub>(g) → CO<sub>2</sub>(g)</span></td>
                                <td class="durum-yok">✗ Değil</td>
                                <td>Girenlerden <span class="mat">CO</span> element değil, bileşiktir.</td>
                            </tr>
                            <tr>
                                <td><span class="mat">2 C(grafit) + 2 O<sub>2</sub>(g) → 2 CO<sub>2</sub>(g)</span></td>
                                <td class="durum-yok">✗ Değil</td>
                                <td>2 mol bileşik oluşmuştur (1 molün oluşum ısısı bu değerin yarısıdır).</td>
                            </tr>
                            <tr>
                                <td><span class="mat">C(elmas) + O<sub>2</sub>(g) → CO<sub>2</sub>(g)</span></td>
                                <td class="durum-yok">✗ Değil</td>
                                <td>Karbonun en kararlı allotropu grafit olduğu için elmas kullanılamaz.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="not-bolum">
                <h3>3. Elementlerin Sıfır Kuralı ve İşaret Anlamı</h3>
                <div class="iki-sutun">
                    <div class="bilgi-karti yesil">
                        <span class="kart-baslik">ΔH°<sub>ol</sub> = 0 (En Kararlı Elementler)</span>
                        <p><strong>Gaz:</strong> <span class="mat">H<sub>2</sub>(g), O<sub>2</sub>(g), N<sub>2</sub>(g), F<sub>2</sub>(g), Cl<sub>2</sub>(g), He(g), Ne(g), Ar(g)</span></p>
                        <p><strong>Sıvı:</strong> <span class="mat">Hg(s), Br<sub>2</sub>(s)</span></p>
                        <p><strong>Katı:</strong> <span class="mat">C(grafit), Fe(k), Cu(k), Na(k), Mg(k), I<sub>2</sub>(k), S(rombik)</span></p>
                    </div>
                    <div class="bilgi-karti kirmizi">
                        <span class="kart-baslik">ΔH°<sub>ol</sub> ≠ 0 (Sıfır Olmayanlar)</span>
                        <p>Elementin en kararlı hâli dışındaki fiziksel hâlleri, tek atomlu gaz hâli ve diğer allotropları sıfır değildir:</p>
                        <p><span class="mat">O<sub>3</sub>(g), C(elmas), Fe(s), Br<sub>2</sub>(g), H(g), S(monoklinik)</span></p>
                    </div>
                </div>

                <div class="iki-sutun">
                    <div class="bilgi-karti pembe">
                        <span class="kart-baslik">Ekzotermik Tepkime (<span class="mat">ΔH° &lt; 0</span>)</span>
                        <p>Dışarı ısı verir: <span class="mat">Girenler → Ürünler + Isı</span></p>
                        <p><span class="mat">H°<sub>ürünler</sub> &lt; H°<sub>girenler</sub></span> olduğundan ürünler daha düşük enerjili ve daha kararlıdır.</p>
                    </div>
                    <div class="bilgi-karti mavi">
                        <span class="kart-baslik">Endotermik Tepkime (<span class="mat">ΔH° &gt; 0</span>)</span>
                        <p>Dışarıdan ısı alır: <span class="mat">Girenler + Isı → Ürünler</span></p>
                        <p><span class="mat">H°<sub>ürünler</sub> &gt; H°<sub>girenler</sub></span> olduğundan girenler daha düşük enerjili ve daha kararlıdır.</p>
                    </div>
                </div>
            </div>

            <div class="not-bolum">
                <h3>4. Standart Tepkime Entalpisi Formülü</h3>
                <div class="formul-kutusu">
                    <div class="formul-ana">ΔH°<sub>tepkime</sub> = ∑ [ n · ΔH°<sub>ol</sub>(ürünler) ] − ∑ [ m · ΔH°<sub>ol</sub>(girenler) ]</div>
                    <div class="formul-alt">a A + b B → c C + d D &nbsp;için:&nbsp; ΔH°<sub>tepkime</sub> = [ c · ΔH°<sub>ol</sub>(C) + d · ΔH°<sub>ol</sub>(D) ] − [ a · ΔH°<sub>ol</sub>(A) + b · ΔH°<sub>ol</sub>(B) ]</div>
                    <div class="formul-aciklama"><strong>∑</strong>: toplam işareti &nbsp;|&nbsp; <strong>n, m</strong>: denklemdeki mol katsayıları &nbsp;|&nbsp; Sıralama daima <strong>Ürünler − Girenler</strong> şeklindedir.</div>
                </div>
            </div>

            <div class="not-bolum">
                <h3>5. Adım Adım Sayısal Uygulama</h3>
                <div class="ornek-kutusu">
                    <div class="ornek-tepkime">CH<sub>4</sub>(g) + 2 O<sub>2</sub>(g) → CO<sub>2</sub>(g) + 2 H<sub>2</sub>O(s)</div>
                    <div class="veri-satiri">
                        <span><span class="mat">ΔH°<sub>ol</sub>(CH<sub>4</sub>, g) = −75 kJ/mol</span></span>
                        <span><span class="mat">ΔH°<sub>ol</sub>(O<sub>2</sub>, g) = 0 kJ/mol</span></span>
                        <span><span class="mat">ΔH°<sub>ol</sub>(CO<sub>2</sub>, g) = −394 kJ/mol</span></span>
                        <span><span class="mat">ΔH°<sub>ol</sub>(H<sub>2</sub>O, s) = −286 kJ/mol</span></span>
                    </div>
                    <p class="cozum-adim"><strong>1. Adım (Ürünler):</strong> <span class="mat">1 · (−394) + 2 · (−286) = −394 + (−572) = −966 kJ</span></p>
                    <p class="cozum-adim"><strong>2. Adım (Girenler):</strong> <span class="mat">1 · (−75) + 2 · (0) = −75 kJ</span></p>
                    <p class="cozum-adim"><strong>3. Adım (Fark):</strong> <span class="mat">ΔH°<sub>tepkime</sub> = (−966) − (−75) = −966 + 75 = <strong>−891 kJ</strong></span></p>
                    <p class="cozum-sonuc"><strong>Yorum:</strong> Sonuç negatif (<span class="mat">ΔH° &lt; 0</span>) çıktığı için tepkime ekzotermiktir; 1 mol <span class="mat">CH<sub>4</sub></span> gazının yanması sırasında yaklaşık <strong>891 kJ</strong> ısı açığa çıkar.</p>
                </div>
            </div>

            <div class="not-bolum">
                <h3>6. Entalpiyi Etkileyen Faktörler ve İşlem Kuralları</h3>
                <ul class="not-madde-listesi">
                    <li><strong>Fiziksel hâl farkı:</strong> Maddenin katı, sıvı veya gaz olması entalpiyi değiştirir. Örneğin 1 mol su oluşurken <span class="mat">ΔH°<sub>ol</sub>(H<sub>2</sub>O, s) = −285,8 kJ/mol</span> iken <span class="mat">ΔH°<sub>ol</sub>(H<sub>2</sub>O, g) = −241,8 kJ/mol</span>'dür.</li>
                    <li><strong>Madde miktarı ve katsayı:</strong> Bir tepkime bir <span class="mat">k</span> sayısıyla çarpılırsa <span class="mat">ΔH°</span> değeri de <span class="mat">k</span> ile çarpılır. Örneğin <span class="mat">2 mol CO<sub>2</sub>(g)</span> oluşumunda <span class="mat">ΔH° = 2 · (−393,5) = −787,0 kJ</span> olur.</li>
                    <li><strong>Ters çevirme (ayrışma entalpisi):</strong> Tepkime ters çevrilirse <span class="mat">ΔH°</span> değerinin işareti değişir. Örneğin <span class="mat">H<sub>2</sub>O(s) → H<sub>2</sub>(g) + <span class="kesir"><span class="pay">1</span><span class="payda">2</span></span> O<sub>2</sub>(g)</span> ayrışma tepkimesinde <span class="mat">ΔH° = +285,8 kJ</span>'dür.</li>
                    <li><strong>Bağlı olduğu diğer değişkenler:</strong> Maddelerin türü, sıcaklık ve basınç.</li>
                    <li><strong>Bağlı olmadığı etkenler:</strong> Tepkimenin izlediği yol (mekanizma / basamak sayısı) ve katalizör kullanımı <span class="mat">ΔH°</span> değerini <strong>değiştirmez</strong>.</li>
                </ul>
            </div>

            <div class="dikkat-kutusu">
                <strong class="uyari-baslik">Önemli Noktalar</strong>
                <ul class="not-madde-listesi">
                    <li>Formüldeki eksi (<span class="mat">−</span>) işareti girenler parantezinin tamamına dağıtılır: <span class="mat">−(−75) = +75</span>.</li>
                    <li>Verilen maddenin fiziksel hâline (<span class="mat">k, s, g, suda</span>) mutlaka dikkat edilmelidir; sıvı su ile gaz suyun değeri farklıdır.</li>
                    <li>Elementlerin standart en kararlı hâlleri tabloda verilmese bile değeri <span class="mat">0</span> olarak alınır.</li>
                    <li>Minimum enerji eğilimi her zaman ısının yazıldığı tarafa doğrudur.</li>
                </ul>
            </div>
        `
    },
    kim1116: {
        kod: "KİM.11.1.6 • Kimyasal Tepkimelerde Hız",
        soru: "1 Soru",
        baslik: "Tepkime Hızının Zamanla Değişimi",
        kazanim: "Tepkime hızının zamanla değişimini bilimsel veriye dayalı tahmin edebilme.",
        icerik: `
            <div class="not-bolum">
                <h3>1. Ortalama Hız, Anlık Hız ve Birimler</h3>
                <ul class="not-madde-listesi">
                    <li><strong>Ortalama tepkime hızı (<span class="mat">r</span>):</strong> Belirli bir zaman aralığında harcanan giren ya da oluşan ürün miktarındaki değişimin geçen süreye oranıdır.</li>
                    <li><strong>Anlık hız:</strong> Tepkimenin belirli bir <span class="mat">t</span> anındaki hızıdır. Derişim–zaman grafiğinde o noktadan eğriye çizilen <strong>teğetin eğimine</strong> eşittir.</li>
                    <li><strong>İşaret kuralı:</strong> Hız daima <strong>pozitif</strong> (<span class="mat">r ≥ 0</span>) değer alır. Harcanan maddelerin formülündeki eksi (<span class="mat">−</span>) işareti hızın negatif olduğunu değil, madde miktarının azaldığını gösterir.</li>
                    <li><strong>Birimler:</strong> Derişim üzerinden <span class="mat"><span class="kesir"><span class="pay">mol</span><span class="payda">L · s</span></span></span> (ya da <span class="mat"><span class="kesir"><span class="pay">M</span><span class="payda">s</span></span></span>); ayrıca soruya göre <span class="mat"><span class="kesir"><span class="pay">mol</span><span class="payda">s</span></span></span>, <span class="mat"><span class="kesir"><span class="pay">g</span><span class="payda">s</span></span></span>, <span class="mat"><span class="kesir"><span class="pay">L</span><span class="payda">dak</span></span></span> gibi birimler de kullanılır.</li>
                </ul>
            </div>

            <div class="not-bolum">
                <h3>2. Tepkime Hızı Formülleri ve Katsayı İlişkisi</h3>
                <div class="formul-kutusu">
                    <div class="formul-ana">
                        a A + b B → c C + d D &nbsp;için:
                    </div>
                    <div class="formul-ana">
                        r = −<span class="kesir"><span class="pay">Δ[A]</span><span class="payda">a · Δt</span></span>
                        = −<span class="kesir"><span class="pay">Δ[B]</span><span class="payda">b · Δt</span></span>
                        = +<span class="kesir"><span class="pay">Δ[C]</span><span class="payda">c · Δt</span></span>
                        = +<span class="kesir"><span class="pay">Δ[D]</span><span class="payda">d · Δt</span></span>
                    </div>
                    <div class="formul-alt">
                        Pratik oran: &nbsp;
                        <span class="kesir"><span class="pay">r<sub>A</sub></span><span class="payda">a</span></span>
                        = <span class="kesir"><span class="pay">r<sub>B</sub></span><span class="payda">b</span></span>
                        = <span class="kesir"><span class="pay">r<sub>C</sub></span><span class="payda">c</span></span>
                        = <span class="kesir"><span class="pay">r<sub>D</sub></span><span class="payda">d</span></span>
                        &nbsp;&nbsp;|&nbsp;&nbsp;
                        Molarite: &nbsp;
                        [X] = <span class="kesir"><span class="pay">n</span><span class="payda">V</span></span>
                    </div>
                    <div class="formul-aciklama"><strong>Δ[X]</strong> = [X]<sub>son</sub> − [X]<sub>ilk</sub> (derişim değişimi, M) &nbsp;|&nbsp; <strong>Δt</strong> = t<sub>son</sub> − t<sub>ilk</sub> (geçen süre) &nbsp;|&nbsp; <strong>n</strong>: mol sayısı, <strong>V</strong>: kap hacmi (L)</div>
                </div>
            </div>

            <div class="not-bolum">
                <h3>3. Zamanla Değişim ve Grafikler</h3>
                <ul class="not-madde-listesi">
                    <li><strong>Başlangıçta en hızlıdır:</strong> <span class="mat">t = 0</span> anında giren taneciklerin derişimi en yüksektir; birim zamanda gerçekleşen etkin çarpışma sayısı maksimum olduğu için tepkime en hızlı başlar.</li>
                    <li><strong>Zamanla yavaşlar ve durur:</strong> Girenler harcandıkça derişimleri azalır, etkin çarpışma olasılığı düşer. Girenlerden en az biri (sınırlayıcı bileşen) tamamen tükendiğinde tepkime hızı <span class="mat">0</span> olur ve eğriler yataylaşır.</li>
                </ul>

                <div class="iki-sutun">
                    <div class="bilgi-karti pembe">
                        <span class="kart-baslik">Derişim – Zaman Grafiği</span>
                        <svg viewBox="0 0 320 195" style="width: 100%; height: auto; display: block;">
                            <line x1="42" y1="162" x2="296" y2="162" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="296,158 304,162 296,166" fill="#94a3b8" />
                            <line x1="42" y1="162" x2="42" y2="20" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="38,22 42,14 46,22" fill="#94a3b8" />
                            <line x1="252" y1="48" x2="252" y2="162" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,4" />
                            <path d="M 42 36 Q 92 152 252 162 L 286 162" fill="none" stroke="#f472b6" stroke-width="2.6" />
                            <path d="M 42 162 Q 92 58 252 48 L 286 48" fill="none" stroke="#38bdf8" stroke-width="2.6" />
                            <text x="50" y="20" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Derişim (M)</text>
                            <text x="145" y="190" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Zaman (t)</text>
                            <text x="22" y="166" fill="#94a3b8" font-size="10" font-family="Arial, sans-serif">0</text>
                            <text x="242" y="177" fill="#94a3b8" font-size="10" font-family="Arial, sans-serif">t<tspan dy="3" font-size="8">son</tspan></text>
                        </svg>
                        <p style="font-size: 0.86rem; color: #cbd5e1;">
                            <span style="color: #f472b6; font-weight: bold;">● Girenler</span> azalır,
                            <span style="color: #38bdf8; font-weight: bold;">● Ürünler</span> artar.
                            Eğri giderek yatıklaşır (teğet eğimi = anlık hız azalır).
                        </p>
                    </div>

                    <div class="bilgi-karti yesil">
                        <span class="kart-baslik">Hız – Zaman Grafiği</span>
                        <svg viewBox="0 0 320 195" style="width: 100%; height: auto; display: block;">
                            <line x1="42" y1="162" x2="296" y2="162" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="296,158 304,162 296,166" fill="#94a3b8" />
                            <line x1="42" y1="162" x2="42" y2="20" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="38,22 42,14 46,22" fill="#94a3b8" />
                            <path d="M 42 38 Q 92 146 252 162 L 286 162" fill="none" stroke="#4ade80" stroke-width="2.6" />
                            <circle cx="42" cy="38" r="3.5" fill="#4ade80" />
                            <circle cx="252" cy="162" r="3.5" fill="#4ade80" />
                            <text x="50" y="20" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Hız (r)</text>
                            <text x="23" y="42" fill="#4ade80" font-size="11" font-family="Arial, sans-serif">r<tspan dy="3" font-size="8">0</tspan></text>
                            <text x="145" y="190" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Zaman (t)</text>
                            <text x="22" y="166" fill="#94a3b8" font-size="10" font-family="Arial, sans-serif">0</text>
                            <text x="242" y="177" fill="#94a3b8" font-size="10" font-family="Arial, sans-serif">t<tspan dy="3" font-size="8">son</tspan></text>
                            <text x="240" y="151" fill="#4ade80" font-size="10" font-family="Arial, sans-serif">r = 0</text>
                        </svg>
                        <p style="font-size: 0.86rem; color: #cbd5e1;">
                            Tepkime en yüksek hızla (<span class="mat">r<sub>0</sub></span>) başlar; girenler azaldıkça yavaşlar ve <span class="mat">t<sub>son</sub></span> anında hız <span class="mat">0</span> olur.
                        </p>
                    </div>
                </div>
            </div>

            <div class="not-bolum">
                <h3>4. Hızın Takip Edilmesi (Bilimsel Veri Yöntemleri)</h3>
                <p>Bir tepkimenin hızının zamanla değişimi, gözlenebilir ve ölçülebilir özelliklerdeki değişim izlenerek belirlenir:</p>
                <div class="tablo-sarici">
                    <table class="not-tablo">
                        <thead>
                            <tr>
                                <th>Ölçülen Özellik</th>
                                <th>Kullanım Şartı / Yorum</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Basınç veya hacim değişimi</strong></td>
                                <td>Sabit <span class="mat">V, T</span>'de gaz mol sayısı değişiyorsa <strong>basınç</strong>; sabit <span class="mat">P, T</span>'de gaz mol sayısı değişiyorsa <strong>hacim</strong> takip edilir.</td>
                            </tr>
                            <tr>
                                <td><strong>Renk değişimi</strong></td>
                                <td>Girenler ile ürünlerin rengi farklı ise renk koyulaşması ya da açılması izlenir.</td>
                            </tr>
                            <tr>
                                <td><strong>Elektrik iletkenliği</strong></td>
                                <td>Çözeltideki toplam iyon sayısı veya yükü değişiyorsa iletkenlik ölçülür (iyon azalırsa iletkenlik düşer).</td>
                            </tr>
                            <tr>
                                <td><strong>pH değişimi</strong></td>
                                <td>Ortamda <span class="mat">H<sup>+</sup></span> ya da <span class="mat">OH<sup>−</sup></span> derişimi değişiyorsa pH ölçümü yapılır.</td>
                            </tr>
                            <tr>
                                <td><strong>Katı kütlesi / Isı değişimi</strong></td>
                                <td>Çökelek oluşumu, gaz çıkışı veya sabit yalıtılmış kapta sıcaklık değişimi izlenebilir.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="not-bolum">
                <h3>5. Adım Adım Sayısal ve Veri Yorumlama Uygulaması</h3>
                <div class="ornek-kutusu">
                    <div class="ornek-tepkime">N<sub>2</sub>(g) + 3 H<sub>2</sub>(g) → 2 NH<sub>3</sub>(g) &nbsp;&nbsp;(V = 2 L sabit hacimli kap)</div>
                    <div class="tablo-sarici">
                        <table class="not-tablo">
                            <thead>
                                <tr>
                                    <th style="text-align: center;">Zaman, t (s)</th>
                                    <th style="text-align: center;">0</th>
                                    <th style="text-align: center;">10</th>
                                    <th style="text-align: center;">20</th>
                                    <th style="text-align: center;">30</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="text-align: center;"><strong>n(N<sub>2</sub>) (mol)</strong></td>
                                    <td style="text-align: center;"><span class="mat">1,0</span></td>
                                    <td style="text-align: center;"><span class="mat">0,6</span></td>
                                    <td style="text-align: center;"><span class="mat">0,4</span></td>
                                    <td style="text-align: center;"><span class="mat">0,3</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p class="cozum-adim"><strong>1. Adım (0–10 s aralığında <span class="mat">N<sub>2</sub></span> hızı):</strong>
                        <span class="mat">Δn(N<sub>2</sub>) = 0,6 − 1,0 = −0,4 mol</span> &nbsp;→&nbsp;
                        <span class="mat">Δ[N<sub>2</sub>] = <span class="kesir"><span class="pay">−0,4</span><span class="payda">2</span></span> = −0,2 M</span><br>
                        <span class="mat">r<sub>1</sub> = −<span class="kesir"><span class="pay">−0,2</span><span class="payda">10</span></span> = <strong>0,02 <span class="kesir"><span class="pay">mol</span><span class="payda">L · s</span></span></strong></span>
                    </p>
                    <p class="cozum-adim"><strong>2. Adım (Katsayı ilişkisi, 0–10 s):</strong> Katsayılar <span class="mat">1 : 3 : 2</span> olduğundan:<br>
                        <span class="mat">r(H<sub>2</sub>) = 3 · 0,02 = <strong>0,06 <span class="kesir"><span class="pay">mol</span><span class="payda">L · s</span></span></strong></span> (harcanma) &nbsp;|&nbsp;
                        <span class="mat">r(NH<sub>3</sub>) = 2 · 0,02 = <strong>0,04 <span class="kesir"><span class="pay">mol</span><span class="payda">L · s</span></span></strong></span> (oluşma)
                    </p>
                    <p class="cozum-adim"><strong>3. Adım (Sonraki aralıklar):</strong><br>
                        • <strong>10–20 s:</strong> <span class="mat">Δn = −0,2 mol → Δ[N<sub>2</sub>] = −0,1 M → r<sub>2</sub> = <span class="kesir"><span class="pay">0,1</span><span class="payda">10</span></span> = <strong>0,01 <span class="kesir"><span class="pay">mol</span><span class="payda">L · s</span></span></strong></span><br>
                        • <strong>20–30 s:</strong> <span class="mat">Δn = −0,1 mol → Δ[N<sub>2</sub>] = −0,05 M → r<sub>3</sub> = <span class="kesir"><span class="pay">0,05</span><span class="payda">10</span></span> = <strong>0,005 <span class="kesir"><span class="pay">mol</span><span class="payda">L · s</span></span></strong></span>
                    </p>
                    <p class="cozum-adim"><strong>4. Adım (0–30 s genel ortalama):</strong>
                        <span class="mat">Δ[N<sub>2</sub>] = <span class="kesir"><span class="pay">0,3 − 1,0</span><span class="payda">2</span></span> = −0,35 M</span> &nbsp;→&nbsp;
                        <span class="mat">r<sub>ort</sub> = <span class="kesir"><span class="pay">0,35</span><span class="payda">30</span></span> ≈ <strong>0,0117 <span class="kesir"><span class="pay">mol</span><span class="payda">L · s</span></span></strong></span>
                    </p>
                    <p class="cozum-sonuc"><strong>Yorum:</strong> <span class="mat">r<sub>1</sub> &gt; r<sub>2</sub> &gt; r<sub>3</sub></span> (<span class="mat">0,02 &gt; 0,01 &gt; 0,005</span>) olduğu görülür. Tepkime başlangıçta hızlı başlayıp her 10 s'lik aralıkta giderek yavaşlamıştır.</p>
                </div>
            </div>

            <div class="dikkat-kutusu">
                <strong class="uyari-baslik">Önemli Noktalar</strong>
                <ul class="not-madde-listesi">
                    <li>Bir çarpışmanın ürünle sonuçlanması (<strong>etkin çarpışma</strong>) için iki şart gerekir: <strong>uygun geometri</strong> (doğru yönelim) ve <strong>yeterli kinetik enerji</strong> (en az aktifleşme enerjisi <span class="mat">E<sub>a</sub></span> kadar).</li>
                    <li>Soruda verilen birim <span class="mat">mol/s</span> ise doğrudan mol değişimi, <span class="mat">mol/(L·s)</span> veya <span class="mat">M/s</span> ise derişim (<span class="mat">n/V</span>) değişimi kullanılır.</li>
                    <li>Tepkimenin belirli bir andaki hızı sorulursa o noktadaki <strong>teğetin eğimi</strong>; iki zaman arasındaki hız sorulursa <strong>ortalama hız</strong> hesaplanır.</li>
                    <li>Sabit hacimli ve sabit sıcaklıklı kapta gaz mol sayısı girenler ile ürünler arasında <strong>değişmiyorsa</strong> basınç ölçümüyle hız takibi yapılamaz.</li>
                </ul>
            </div>
        `
    },
    kim1117: {
        kod: "KİM.11.1.7 • Kimyasal Tepkimelerde Hız",
        soru: "2 Soru",
        baslik: "Tepkime Hızına Etki Eden Faktörler",
        kazanim: "Tepkime hızına etki eden faktörleri bilimsel sorgulayabilme.",
        icerik: `
            <div class="not-bolum">
                <h3>1. Tepkime Hızını Etkileyen 5 Temel Faktör</h3>
                <ul class="not-madde-listesi">
                    <li><strong>Madde türü (girenlerin cinsi):</strong> Zıt yüklü iyonlar arasındaki tepkimeler (ör. <span class="mat">Ag<sup>+</sup>(suda) + Cl<sup>−</sup>(suda) → AgCl(k)</span>, nötrleşme) bağ koparmaya gerek olmadığından <strong>çok hızlıdır</strong>. Aynı yüklü iyonlar birbirini ittiğinden daha yavaştır. Çok sayıda kovalent bağın kopup yeniden kurulduğu tepkimeler (ör. paslanma, büyük organik moleküllerin yanması) genellikle <strong>yavaştır</strong>.</li>
                    <li><strong>Derişim (konsantrasyon) ve gaz basıncı:</strong> Hız denkleminde yer alan gaz veya sulu çözelti fazındaki girenlerin derişimi artırılırsa birim hacimdeki tanecik sayısı ve etkin çarpışma sayısı artar → <strong>hız (<span class="mat">r</span>) artar</strong>. Sabit sıcaklıkta kap hacmi (<span class="mat">V</span>) küçültülürse gaz derişimi (<span class="mat"><span class="kesir"><span class="pay">n</span><span class="payda">V</span></span></span>) ve basıncı artacağı için hız artar. Hız sabiti (<span class="mat">k</span>) ve aktifleşme enerjisi (<span class="mat">E<sub>a</sub></span>) <strong>değişmez</strong>.</li>
                    <li><strong>Sıcaklık (<span class="mat">T</span>):</strong> Endotermik ya da ekzotermik fark etmeksizin sıcaklık artırıldığında <strong>tüm</strong> tepkimelerin hızı artar. Taneciklerin ortalama kinetik enerjisi yükselir; hem toplam çarpışma sayısı hem de aktifleşme enerjisini (<span class="mat">E<sub>a</sub></span>) aşan tanecik sayısı artar. Hız sabiti (<span class="mat">k</span>) <strong>artar</strong>, <span class="mat">E<sub>a</sub></span> ve <span class="mat">ΔH</span> <strong>değişmez</strong>.</li>
                    <li><strong>Temas yüzeyi (heterojen tepkimeler):</strong> Katı maddenin temas yüzeyi artırıldığında (blok → parça → toz) birim zamandaki etkin çarpışma sayısı artar → <strong><span class="mat">r</span> ve <span class="mat">k</span> artar</strong>. Katının derişimi, <span class="mat">E<sub>a</sub></span>, <span class="mat">ΔH</span> ve toplam ürün miktarı <strong>değişmez</strong>; sadece ürün daha kısa sürede oluşur. (Ör. toz <span class="mat">Zn(k)</span>, levha <span class="mat">Zn(k)</span>'ye göre asitle daha hızlı tepkime verir.)</li>
                    <li><strong>Katalizör (ve inhibitör):</strong> Pozitif katalizör tepkimenin izlediği yolu (mekanizmayı) değiştirerek aktifleşme enerjisini (<span class="mat">E<sub>a</sub></span>) düşürür ve tepkimeden değişmeden çıkar; <strong><span class="mat">r</span> ve <span class="mat">k</span> artar</strong>. İnhibitör (negatif katalizör) ise <span class="mat">E<sub>a</sub></span>'yı artırarak hızı yavaşlatır. Mekanizmalı tepkimelerde katalizör, en yavaş basamağın aktifleşme enerjisini düşürür.</li>
                </ul>
            </div>

            <div class="not-bolum">
                <h3>2. Etki Karşılaştırma Tablosu</h3>
                <div class="tablo-sarici">
                    <table class="not-tablo">
                        <thead>
                            <tr>
                                <th>Faktör (Artırıldığında)</th>
                                <th>Etkin Çarpışma</th>
                                <th>Aktifleşme Enerjisi (<span class="mat">E<sub>a</sub></span>)</th>
                                <th>Hız Sabiti (<span class="mat">k</span>)</th>
                                <th>Tepkime Hızı (<span class="mat">r</span>)</th>
                                <th><span class="mat">ΔH</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Derişim / Gaz basıncı</strong></td>
                                <td>Artar</td>
                                <td>Değişmez</td>
                                <td><strong>Değişmez</strong></td>
                                <td>Artar</td>
                                <td>Değişmez</td>
                            </tr>
                            <tr>
                                <td><strong>Sıcaklık (<span class="mat">T</span>)</strong></td>
                                <td>Artar</td>
                                <td>Değişmez</td>
                                <td><strong>Artar</strong></td>
                                <td>Artar</td>
                                <td>Değişmez</td>
                            </tr>
                            <tr>
                                <td><strong>Temas yüzeyi</strong> (katı)</td>
                                <td>Artar</td>
                                <td>Değişmez</td>
                                <td><strong>Artar</strong></td>
                                <td>Artar</td>
                                <td>Değişmez</td>
                            </tr>
                            <tr>
                                <td><strong>Pozitif katalizör</strong></td>
                                <td>Artar (eşiği aşan)</td>
                                <td><strong>Düşer</strong></td>
                                <td><strong>Artar</strong></td>
                                <td>Artar</td>
                                <td>Değişmez</td>
                            </tr>
                            <tr>
                                <td><strong>İnhibitör</strong> (neg. katalizör)</td>
                                <td>Azalır (eşiği aşan)</td>
                                <td><strong>Artar</strong></td>
                                <td><strong>Azalır</strong></td>
                                <td>Azalır</td>
                                <td>Değişmez</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="not-bolum">
                <h3>3. Kinetik Enerji – Molekül Sayısı Grafikleri</h3>
                <div class="iki-sutun">
                    <div class="bilgi-karti pembe">
                        <span class="kart-baslik">Sıcaklık Etkisi (<span class="mat">T<sub>2</sub> &gt; T<sub>1</sub></span>)</span>
                        <svg viewBox="0 0 320 200" style="width: 100%; height: auto; display: block;">
                            <line x1="36" y1="166" x2="298" y2="166" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="298,162 306,166 298,170" fill="#94a3b8" />
                            <line x1="36" y1="166" x2="36" y2="18" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="32,20 36,12 40,20" fill="#94a3b8" />
                            <path d="M 188 166 L 188 114 C 216 144, 248 157, 290 162 L 290 166 Z" fill="#f472b6" opacity="0.28" />
                            <path d="M 188 166 L 188 150 C 218 161, 252 164, 290 165 L 290 166 Z" fill="#38bdf8" opacity="0.4" />
                            <line x1="188" y1="26" x2="188" y2="166" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5,4" />
                            <path d="M 36 166 C 58 158, 74 42, 98 42 C 122 42, 138 122, 188 150 C 218 161, 252 164, 290 165" fill="none" stroke="#38bdf8" stroke-width="2.4" />
                            <path d="M 36 166 C 68 162, 102 76, 134 76 C 166 76, 178 102, 188 114 C 216 144, 248 157, 290 162" fill="none" stroke="#f472b6" stroke-width="2.4" />
                            <text x="44" y="20" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Molekül sayısı</text>
                            <text x="116" y="194" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Kinetik enerji (KE)</text>
                            <text x="92" y="34" fill="#38bdf8" font-size="11" font-weight="bold" font-family="Arial, sans-serif">T<tspan dy="3" font-size="8">1</tspan></text>
                            <text x="130" y="68" fill="#f472b6" font-size="11" font-weight="bold" font-family="Arial, sans-serif">T<tspan dy="3" font-size="8">2</tspan></text>
                            <text x="218" y="42" fill="#f472b6" font-size="11" font-weight="bold" font-family="Arial, sans-serif">T<tspan dy="3" font-size="8">2</tspan><tspan dy="-3"> &gt; T</tspan><tspan dy="3" font-size="8">1</tspan></text>
                            <text x="181" y="180" fill="#fbbf24" font-size="11" font-weight="bold" font-family="Arial, sans-serif">E<tspan dy="3" font-size="8">a</tspan></text>
                        </svg>
                        <p style="font-size: 0.85rem; color: #cbd5e1;">
                            Eğri sağa-aşağı kayar; <span class="mat">E<sub>a</sub></span> çizgisi <strong>sabit kalır</strong>.
                            <span style="color: #f472b6; font-weight: bold;">T<sub>2</sub></span>'de eşiği aşan alan daha büyüktür.
                        </p>
                    </div>

                    <div class="bilgi-karti yesil">
                        <span class="kart-baslik">Katalizör Etkisi (<span class="mat">T</span> sabit)</span>
                        <svg viewBox="0 0 320 200" style="width: 100%; height: auto; display: block;">
                            <line x1="36" y1="166" x2="298" y2="166" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="298,162 306,166 298,170" fill="#94a3b8" />
                            <line x1="36" y1="166" x2="36" y2="18" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="32,20 36,12 40,20" fill="#94a3b8" />
                            <path d="M 152 166 L 152 92 C 168 122, 186 138, 206 148 L 206 166 Z" fill="#4ade80" opacity="0.28" />
                            <path d="M 206 166 L 206 148 C 232 159, 258 163, 290 165 L 290 166 Z" fill="#94a3b8" opacity="0.35" />
                            <line x1="152" y1="26" x2="152" y2="166" stroke="#4ade80" stroke-width="1.6" stroke-dasharray="5,4" />
                            <line x1="206" y1="26" x2="206" y2="166" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5,4" />
                            <line x1="201" y1="36" x2="160" y2="36" stroke="#4ade80" stroke-width="1.8" />
                            <polygon points="162,32 154,36 162,40" fill="#4ade80" />
                            <path d="M 36 166 C 62 160, 82 46, 112 46 C 128 46, 140 68, 152 92 C 168 122, 186 138, 206 148 C 232 159, 258 163, 290 165" fill="none" stroke="#38bdf8" stroke-width="2.4" />
                            <text x="44" y="20" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Molekül sayısı</text>
                            <text x="116" y="194" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Kinetik enerji (KE)</text>
                            <text x="228" y="48" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">T sabit</text>
                            <text x="142" y="180" fill="#4ade80" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">E<tspan dy="3" font-size="7.5">a1</tspan></text>
                            <text x="196" y="180" fill="#fbbf24" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">E<tspan dy="3" font-size="7.5">a2</tspan></text>
                        </svg>
                        <p style="font-size: 0.85rem; color: #cbd5e1;">
                            Eğri <strong>değişmez</strong>; eşik enerjisi sola kayar (<span class="mat">E<sub>a1</sub> &lt; E<sub>a2</sub></span>).
                            <span style="color: #4ade80; font-weight: bold;">E<sub>a1</sub></span> (katalizörlü) eşiği aşan alan büyür.
                        </p>
                    </div>
                </div>
            </div>

            <div class="not-bolum">
                <h3>4. Potansiyel Enerji – Tepkime Koordinatı (Katalizör Etkisi)</h3>
                <div class="bilgi-karti mavi">
                    <svg viewBox="0 0 420 205" style="width: 100%; max-width: 560px; height: auto; display: block; margin: 0 auto;">
                        <line x1="46" y1="172" x2="394" y2="172" stroke="#94a3b8" stroke-width="1.8" />
                        <polygon points="394,168 402,172 394,176" fill="#94a3b8" />
                        <line x1="46" y1="172" x2="46" y2="18" stroke="#94a3b8" stroke-width="1.8" />
                        <polygon points="42,20 46,12 50,20" fill="#94a3b8" />
                        <line x1="100" y1="126" x2="352" y2="126" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,4" />
                        <line x1="290" y1="92" x2="352" y2="92" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,4" />
                        <line x1="122" y1="34" x2="195" y2="34" stroke="#fbbf24" stroke-width="1.1" stroke-dasharray="3,3" />
                        <line x1="122" y1="36" x2="122" y2="124" stroke="#fbbf24" stroke-width="1.6" />
                        <line x1="118" y1="36" x2="126" y2="36" stroke="#fbbf24" stroke-width="1.4" />
                        <line x1="118" y1="124" x2="126" y2="124" stroke="#fbbf24" stroke-width="1.4" />
                        <line x1="195" y1="70" x2="195" y2="124" stroke="#4ade80" stroke-width="1.6" />
                        <line x1="191" y1="70" x2="199" y2="70" stroke="#4ade80" stroke-width="1.4" />
                        <line x1="191" y1="124" x2="199" y2="124" stroke="#4ade80" stroke-width="1.4" />
                        <line x1="344" y1="94" x2="344" y2="124" stroke="#38bdf8" stroke-width="2" />
                        <line x1="340" y1="94" x2="348" y2="94" stroke="#38bdf8" stroke-width="1.6" />
                        <line x1="340" y1="124" x2="348" y2="124" stroke="#38bdf8" stroke-width="1.6" />
                        <path d="M 46 126 L 100 126 C 138 126, 152 34, 195 34 C 238 34, 252 92, 290 92 L 374 92" fill="none" stroke="#fbbf24" stroke-width="2.6" />
                        <path d="M 100 126 C 138 126, 158 68, 195 68 C 232 68, 252 92, 290 92" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="6,4" />
                        <text x="54" y="21" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">PE (kJ)</text>
                        <text x="164" y="196" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Tepkime koordinatı</text>
                        <text x="52" y="119" fill="#e2e8f0" font-size="10.5" font-family="Arial, sans-serif">Girenler</text>
                        <text x="304" y="84" fill="#e2e8f0" font-size="10.5" font-family="Arial, sans-serif">Ürünler</text>
                        <text x="162" y="25" fill="#fbbf24" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">Katalizörsüz</text>
                        <text x="166" y="61" fill="#4ade80" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">Katalizörlü</text>
                        <text x="97" y="82" fill="#fbbf24" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">E<tspan dy="3" font-size="7.5">ai</tspan></text>
                        <text x="202" y="102" fill="#4ade80" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">E'<tspan dy="3" font-size="7.5">ai</tspan></text>
                        <text x="353" y="113" fill="#38bdf8" font-size="11" font-weight="bold" font-family="Arial, sans-serif">ΔH</text>
                    </svg>
                    <p style="font-size: 0.88rem; color: #cbd5e1; text-align: center;">
                        Katalizör hem ileri (<span class="mat">E<sub>ai</sub></span>) hem geri (<span class="mat">E<sub>ag</sub></span>) aktifleşme enerjisini <strong>aynı miktarda</strong> düşürür. Başlangıç ve bitiş enerjileri sabit kaldığından <span class="mat">ΔH = E<sub>ai</sub> − E<sub>ag</sub></span> ve <strong>toplam ürün miktarı değişmez</strong>.
                    </p>
                </div>
            </div>

            <div class="not-bolum">
                <h3>5. Adım Adım Sayısal Uygulama</h3>
                <div class="ornek-kutusu">
                    <div class="ornek-tepkime">2 NO(g) + O<sub>2</sub>(g) → 2 NO<sub>2</sub>(g) &nbsp;&nbsp;(hız bağıntısı: r = k · [NO]<sup>2</sup> · [O<sub>2</sub>])</div>
                    <p class="cozum-adim"><strong>A) Hacim Değişimi (sabit sıcaklık):</strong> Kap hacmi yarıya (<span class="mat">V → <span class="kesir"><span class="pay">V</span><span class="payda">2</span></span></span>) indirilirse her iki gazın derişimi <strong>2 katına</strong> çıkar (<span class="mat">[NO]' = 2[NO]</span>, <span class="mat">[O<sub>2</sub>]' = 2[O<sub>2</sub>]</span>):<br>
                        <span class="mat">r' = k · (2[NO])<sup>2</sup> · (2[O<sub>2</sub>]) = 4 · 2 · k · [NO]<sup>2</sup> · [O<sub>2</sub>] = <strong>8 · r</strong></span> &nbsp;(Hız <strong>8 katına</strong> çıkar, <span class="mat">k</span> değişmez.)
                    </p>
                    <p class="cozum-adim"><strong>B) Katalizör ve Entalpi İlişkisi:</strong> Bir tepkimede katalizörsüz <span class="mat">E<sub>ai</sub> = 120 kJ</span> ve <span class="mat">E<sub>ag</sub> = 80 kJ</span> olsun. Pozitif katalizör eşik enerjisini <span class="mat">30 kJ</span> düşürdüğünde:<br>
                        • Katalizörsüz: <span class="mat">ΔH = E<sub>ai</sub> − E<sub>ag</sub> = 120 − 80 = <strong>+40 kJ</strong></span><br>
                        • Katalizörlü: <span class="mat">E'<sub>ai</sub> = 120 − 30 = 90 kJ</span>, &nbsp;<span class="mat">E'<sub>ag</sub> = 80 − 30 = 50 kJ</span> &nbsp;→&nbsp; <span class="mat">ΔH' = 90 − 50 = <strong>+40 kJ</strong></span>
                    </p>
                    <p class="cozum-sonuc"><strong>Yorum:</strong> Hacim küçültülmesi derişim artışı sağladığından <span class="mat">k</span> sabit kalır ve hızı 8 katına çıkarır. Katalizör ise <span class="mat">E<sub>ai</sub></span> ile <span class="mat">E<sub>ag</sub></span>'yi eşit miktarda (30 kJ) düşürür, <span class="mat">ΔH</span> değerini değiştirmez.</p>
                </div>
            </div>

            <div class="dikkat-kutusu">
                <strong class="uyari-baslik">Önemli Noktalar ve Pratik Kodlama</strong>
                <ul class="not-madde-listesi">
                    <li><strong>T-S-K kuralı:</strong> Hız sabitini (<span class="mat">k</span>) değiştiren dış etkenler <strong>T</strong>emas yüzeyi, <strong>S</strong>ıcaklık ve <strong>K</strong>atalizördür (ek olarak madde türü). Derişim ve basınç <span class="mat">k</span> değerini <strong>değiştirmez</strong>.</li>
                    <li><strong>Tek etkili kural:</strong> Aktifleşme enerjisini (<span class="mat">E<sub>a</sub></span>) değiştiren tek etken <strong>katalizör / inhibitör</strong> kullanımıdır.</li>
                    <li><strong>İnert (tepkimesiz) gaz eklenmesi:</strong> <strong>Sabit hacimli</strong> kapta giren gazların derişimi değişmediği için hız <strong>etkilenmez</strong>. <strong>Sabit basınçlı</strong> (pistonlu) kapta hacim büyüyüp derişimler düştüğü için hız <strong>azalır</strong>.</li>
                    <li><strong>Katalizör fazı:</strong> Tepkimedeki maddelerle aynı fazdaysa <strong>homojen katalizör</strong>, farklı fazdaysa <strong>heterojen katalizör</strong> adını alır.</li>
                </ul>
            </div>
        `
    },
    kim1118: {
        kod: "KİM.11.1.8 • Kimyasal Tepkimelerde Hız",
        soru: "1 Soru",
        baslik: "Kimyasal Tepkimelerin Hız Denklemi",
        kazanim: "Kimyasal tepkimelerin hız denklemini bilimsel veriye dayalı tahmin edebilme.",
        icerik: `
            <div class="not-bolum">
                <h3>1. Hız Denklemi (Bağıntısı) ve Yazım Kuralları</h3>
                <div class="formul-kutusu">
                    <div class="formul-ana">a A + b B → c C &nbsp;&nbsp;için:&nbsp;&nbsp; r = k · [A]<sup>x</sup> · [B]<sup>y</sup></div>
                    <div class="formul-alt">Tepkime derecesi (mertebesi): &nbsp; n = x + y</div>
                    <div class="formul-aciklama"><strong>r</strong>: tepkime hızı &nbsp;|&nbsp; <strong>k</strong>: hız sabiti &nbsp;|&nbsp; <strong>[A], [B]</strong>: molar derişim (mol/L) &nbsp;|&nbsp; <strong>x, y</strong>: deneysel olarak belirlenen üsler</div>
                </div>
                <ul class="not-madde-listesi">
                    <li><strong>Sadece girenler yazılır:</strong> Hız denkleminde ürünlerin derişimi yer almaz.</li>
                    <li><strong>Fiziksel hâl kuralı:</strong> Yalnızca <strong>gaz (<span class="mat">g</span>)</strong> ve <strong>suda çözünmüş (<span class="mat">suda</span>)</strong> hâldeki girenler yazılır. Saf <strong>katı (<span class="mat">k</span>)</strong> ve saf <strong>sıvı (<span class="mat">s</span>)</strong> maddelerin derişimi sabit kabul edildiğinden hız denklemine yazılmaz.</li>
                    <li><strong>Tepkime derecesi:</strong> Hız denklemindeki derişim üslerinin toplamıdır (<span class="mat">n = x + y</span>). Tek bir madde için üs, o maddeye göre dereceyi belirtir (<span class="mat">A</span>'ya göre <span class="mat">x</span>., <span class="mat">B</span>'ye göre <span class="mat">y</span>. derece).</li>
                    <li><strong>Molekülerite:</strong> Bir tepkime basamağındaki giren maddelerin katsayıları toplamıdır (katı/sıvı ayrımı yapılmadan tüm tanecikler sayılır).</li>
                    <li><strong>Hız sabiti (<span class="mat">k</span>):</strong> Derişim ve basınca bağlı değildir; yalnızca <strong>madde türü, sıcaklık, temas yüzeyi ve katalizör</strong> değiştiğinde değişir.</li>
                </ul>
            </div>

            <div class="not-bolum">
                <h3>2. Tepkime Derecesi ve Hız Sabiti (k) Birimi Tablosu</h3>
                <div class="formul-kutusu">
                    <div class="formul-ana">
                        k birimi = <span class="kesir"><span class="pay">L<sup>n − 1</sup></span><span class="payda">mol<sup>n − 1</sup> · s</span></span>
                        &nbsp;&nbsp;(veya&nbsp; M<sup>1 − n</sup> · s<sup>−1</sup>)
                    </div>
                    <div class="formul-aciklama"><strong>n</strong>: tepkime derecesi &nbsp;|&nbsp; Hız birimi <span class="mat">mol/(L·s)</span> iken geçerlidir.</div>
                </div>
                <div class="tablo-sarici">
                    <table class="not-tablo">
                        <thead>
                            <tr>
                                <th>Derece (<span class="mat">n</span>)</th>
                                <th>Örnek Hız Bağıntısı</th>
                                <th>Hız Sabiti (<span class="mat">k</span>) Birimi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>0. derece</strong> (<span class="mat">n = 0</span>)</td>
                                <td><span class="mat">r = k</span></td>
                                <td><span class="mat"><span class="kesir"><span class="pay">mol</span><span class="payda">L · s</span></span></span> &nbsp;(veya <span class="mat">M · s<sup>−1</sup></span>)</td>
                            </tr>
                            <tr>
                                <td><strong>1. derece</strong> (<span class="mat">n = 1</span>)</td>
                                <td><span class="mat">r = k · [A]</span></td>
                                <td><span class="mat"><span class="kesir"><span class="pay">1</span><span class="payda">s</span></span></span> &nbsp;(veya <span class="mat">s<sup>−1</sup></span>)</td>
                            </tr>
                            <tr>
                                <td><strong>2. derece</strong> (<span class="mat">n = 2</span>)</td>
                                <td><span class="mat">r = k · [A]<sup>2</sup></span> veya <span class="mat">k · [A] · [B]</span></td>
                                <td><span class="mat"><span class="kesir"><span class="pay">L</span><span class="payda">mol · s</span></span></span></td>
                            </tr>
                            <tr>
                                <td><strong>3. derece</strong> (<span class="mat">n = 3</span>)</td>
                                <td><span class="mat">r = k · [A]<sup>2</sup> · [B]</span></td>
                                <td><span class="mat"><span class="kesir"><span class="pay">L<sup>2</sup></span><span class="payda">mol<sup>2</sup> · s</span></span></span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="not-bolum">
                <h3>3. Tek Basamaklı ve Mekanizmalı Tepkimeler</h3>
                <div class="iki-sutun">
                    <div class="bilgi-karti yesil">
                        <span class="kart-baslik">Tek Basamaklı Tepkime</span>
                        <p>Tepkime tek adımda gerçekleşiyorsa üsler, girenlerin katsayılarına eşittir:</p>
                        <p><strong>•</strong> <span class="mat">N<sub>2</sub>(g) + 3 H<sub>2</sub>(g) → 2 NH<sub>3</sub>(g)</span><br>
                        <span class="mat">r = k · [N<sub>2</sub>] · [H<sub>2</sub>]<sup>3</sup></span> &nbsp;(Derece: <span class="mat">1 + 3 = 4</span>)</p>
                        <p><strong>•</strong> <span class="mat">CaCO<sub>3</sub>(k) + 2 HCl(suda) → CaCl<sub>2</sub>(suda) + H<sub>2</sub>O(s) + CO<sub>2</sub>(g)</span><br>
                        <span class="mat">r = k · [HCl]<sup>2</sup></span> &nbsp;(Derece: <span class="mat">2</span>; katı yazılmaz)</p>
                    </div>
                    <div class="bilgi-karti pembe">
                        <span class="kart-baslik">Mekanizmalı (Çok Basamaklı) Tepkime</span>
                        <p>Hız denklemi <strong>en yavaş basamağın girenlerine</strong> göre yazılır:</p>
                        <p><strong>1. (Yavaş):</strong> <span class="mat">NO<sub>2</sub>(g) + NO<sub>2</sub>(g) → NO<sub>3</sub>(g) + NO(g)</span><br>
                        <strong>2. (Hızlı):</strong> <span class="mat">NO<sub>3</sub>(g) + CO(g) → NO<sub>2</sub>(g) + CO<sub>2</sub>(g)</span><br>
                        <strong>Net:</strong> <span class="mat">NO<sub>2</sub>(g) + CO(g) → NO(g) + CO<sub>2</sub>(g)</span></p>
                        <p><span class="mat">r = k · [NO<sub>2</sub>]<sup>2</sup></span> &nbsp;|&nbsp; <strong>Ara ürün:</strong> <span class="mat">NO<sub>3</sub>(g)</span></p>
                    </div>
                </div>

                <div class="bilgi-karti mavi">
                    <span class="kart-baslik" style="text-align: center;">İki Basamaklı Mekanizmalı Tepkime (PE – Tepkime Koordinatı)</span>
                    <svg viewBox="0 0 420 205" style="width: 100%; max-width: 560px; height: auto; display: block; margin: 0 auto;">
                        <line x1="46" y1="172" x2="394" y2="172" stroke="#94a3b8" stroke-width="1.8" />
                        <polygon points="394,168 402,172 394,176" fill="#94a3b8" />
                        <line x1="46" y1="172" x2="46" y2="18" stroke="#94a3b8" stroke-width="1.8" />
                        <polygon points="42,20 46,12 50,20" fill="#94a3b8" />
                        <line x1="88" y1="130" x2="148" y2="130" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,4" />
                        <line x1="205" y1="104" x2="290" y2="104" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,4" />
                        <line x1="132" y1="36" x2="132" y2="128" stroke="#f472b6" stroke-width="1.6" />
                        <line x1="128" y1="36" x2="136" y2="36" stroke="#f472b6" stroke-width="1.4" />
                        <line x1="128" y1="128" x2="136" y2="128" stroke="#f472b6" stroke-width="1.4" />
                        <line x1="274" y1="60" x2="274" y2="102" stroke="#4ade80" stroke-width="1.6" />
                        <line x1="270" y1="60" x2="278" y2="60" stroke="#4ade80" stroke-width="1.4" />
                        <line x1="270" y1="102" x2="278" y2="102" stroke="#4ade80" stroke-width="1.4" />
                        <path d="M 46 130 L 88 130 C 108 130, 114 34, 132 34 C 154 34, 178 104, 205 104 C 232 104, 250 58, 274 58 C 298 58, 308 140, 332 140 L 380 140" fill="none" stroke="#38bdf8" stroke-width="2.6" />
                        <text x="53" y="16" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">PE (kJ)</text>
                        <text x="164" y="196" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Tepkime koordinatı</text>
                        <text x="50" y="122" fill="#e2e8f0" font-size="10" font-family="Arial, sans-serif">Girenler</text>
                        <text x="205" y="121" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="bold" font-family="Arial, sans-serif">Ara ürün</text>
                        <text x="335" y="132" fill="#e2e8f0" font-size="10" font-family="Arial, sans-serif">Ürünler</text>
                        <text x="142" y="24" text-anchor="middle" fill="#f472b6" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">1. Basamak (Yavaş)</text>
                        <text x="274" y="48" text-anchor="middle" fill="#4ade80" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">2. Basamak (Hızlı)</text>
                        <text x="139" y="88" fill="#f472b6" font-size="10" font-weight="bold" font-family="Arial, sans-serif">E<tspan dy="3" font-size="7.5">ai1</tspan></text>
                        <text x="269" y="86" text-anchor="end" fill="#4ade80" font-size="10" font-weight="bold" font-family="Arial, sans-serif">E<tspan dy="3" font-size="7.5">ai2</tspan></text>
                    </svg>
                    <p style="font-size: 0.86rem; color: #cbd5e1; text-align: center;">
                        Aktifleşme enerjisi en büyük olan basamak (<span class="mat">E<sub>ai1</sub> &gt; E<sub>ai2</sub></span>) <strong>en yavaş basamaktır</strong> ve tepkime hızını belirler. <strong>Ara ürün</strong> bir basamakta oluşup sonrakinde harcanır; <strong>katalizör</strong> ise girip değişmeden çıkar.
                    </p>
                </div>
            </div>

            <div class="not-bolum">
                <h3>4. Deney Verilerinden Hız Denklemi Bulma (Adım Adım Uygulama)</h3>
                <div class="ornek-kutusu">
                    <div class="ornek-tepkime">2 X(g) + Y(g) + Z(g) → Ürünler &nbsp;&nbsp;(sabit sıcaklık)</div>
                    <div class="tablo-sarici">
                        <table class="not-tablo">
                            <thead>
                                <tr>
                                    <th style="text-align: center;">Deney</th>
                                    <th style="text-align: center;">[X] (M)</th>
                                    <th style="text-align: center;">[Y] (M)</th>
                                    <th style="text-align: center;">[Z] (M)</th>
                                    <th style="text-align: center;">Başlangıç Hızı (mol / L·s)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="text-align: center;"><strong>1</strong></td>
                                    <td style="text-align: center;"><span class="mat">0,1</span></td>
                                    <td style="text-align: center;"><span class="mat">0,1</span></td>
                                    <td style="text-align: center;"><span class="mat">0,1</span></td>
                                    <td style="text-align: center;"><span class="mat">2 · 10<sup>−3</sup></span></td>
                                </tr>
                                <tr>
                                    <td style="text-align: center;"><strong>2</strong></td>
                                    <td style="text-align: center;"><span class="mat">0,2</span></td>
                                    <td style="text-align: center;"><span class="mat">0,1</span></td>
                                    <td style="text-align: center;"><span class="mat">0,1</span></td>
                                    <td style="text-align: center;"><span class="mat">4 · 10<sup>−3</sup></span></td>
                                </tr>
                                <tr>
                                    <td style="text-align: center;"><strong>3</strong></td>
                                    <td style="text-align: center;"><span class="mat">0,1</span></td>
                                    <td style="text-align: center;"><span class="mat">0,2</span></td>
                                    <td style="text-align: center;"><span class="mat">0,1</span></td>
                                    <td style="text-align: center;"><span class="mat">8 · 10<sup>−3</sup></span></td>
                                </tr>
                                <tr>
                                    <td style="text-align: center;"><strong>4</strong></td>
                                    <td style="text-align: center;"><span class="mat">0,2</span></td>
                                    <td style="text-align: center;"><span class="mat">0,1</span></td>
                                    <td style="text-align: center;"><span class="mat">0,3</span></td>
                                    <td style="text-align: center;"><span class="mat">4 · 10<sup>−3</sup></span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p class="cozum-adim"><strong>1. Adım (1 ve 2. Deneyler — <span class="mat">[X]</span> etkisi):</strong> <span class="mat">[Y]</span> ve <span class="mat">[Z]</span> sabit; <span class="mat">[X]</span> 2 katına çıkınca hız 2 katına çıktı:<br>
                        <span class="mat">2<sup>x</sup> = 2 &nbsp;⇒&nbsp; <strong>x = 1</strong></span>
                    </p>
                    <p class="cozum-adim"><strong>2. Adım (1 ve 3. Deneyler — <span class="mat">[Y]</span> etkisi):</strong> <span class="mat">[X]</span> ve <span class="mat">[Z]</span> sabit; <span class="mat">[Y]</span> 2 katına çıkınca hız 4 katına çıktı:<br>
                        <span class="mat">2<sup>y</sup> = 4 &nbsp;⇒&nbsp; <strong>y = 2</strong></span>
                    </p>
                    <p class="cozum-adim"><strong>3. Adım (2 ve 4. Deneyler — <span class="mat">[Z]</span> etkisi):</strong> <span class="mat">[X]</span> ve <span class="mat">[Y]</span> sabit; <span class="mat">[Z]</span> 3 katına çıkmasına rağmen hız değişmedi:<br>
                        <span class="mat">3<sup>z</sup> = 1 &nbsp;⇒&nbsp; <strong>z = 0</strong></span> &nbsp;(<span class="mat">Z</span> hız denkleminde yer almaz.)
                    </p>
                    <p class="cozum-adim"><strong>4. Adım (Hız denklemi ve derece):</strong>
                        <span class="mat"><strong>r = k · [X] · [Y]<sup>2</sup></strong></span> &nbsp;|&nbsp; Tepkime derecesi: <span class="mat">1 + 2 = <strong>3</strong></span>
                    </p>
                    <p class="cozum-adim"><strong>5. Adım (<span class="mat">k</span> değeri — 1. Deneyden):</strong>
                        <span class="mat">2 · 10<sup>−3</sup> = k · (10<sup>−1</sup>) · (10<sup>−1</sup>)<sup>2</sup> &nbsp;⇒&nbsp; 2 · 10<sup>−3</sup> = k · 10<sup>−3</sup> &nbsp;⇒&nbsp; <strong>k = 2 <span class="kesir"><span class="pay">L<sup>2</sup></span><span class="payda">mol<sup>2</sup> · s</span></span></strong></span>
                    </p>
                    <p class="cozum-sonuc"><strong>Yorum:</strong> Net tepkime katsayıları (<span class="mat">[X]<sup>2</sup> · [Y] · [Z]</span>) ile deneysel hız denklemi (<span class="mat">[X] · [Y]<sup>2</sup></span>) uyuşmadığından tepkime <strong>mekanizmalıdır</strong>. Yavaş basamağın girenleri <span class="mat">X + 2 Y</span> şeklindedir.</p>
                </div>
            </div>

            <div class="dikkat-kutusu">
                <strong class="uyari-baslik">Önemli Noktalar</strong>
                <ul class="not-madde-listesi">
                    <li><strong>Sıfırıncı üs anlamı:</strong> Derişimi değiştiği hâlde hızı değiştirmeyen maddenin üssü <span class="mat">0</span>'dır (<span class="mat">a<sup>0</sup> = 1</span>) ve hız denklemine yazılmaz.</li>
                    <li><strong>Mekanizma testi:</strong> Deneysel hız denklemi net tepkimeyle uyuşmuyorsa tepkime <strong>kesinlikle çok basamaklıdır</strong>; uyuşuyorsa tek basamaklı olabilir.</li>
                    <li><strong>Sabit madde yoksa oran yöntemi:</strong> İki deney arasında birden fazla derişim değişiyorsa
                        <span class="mat"><span class="kesir"><span class="pay">r<sub>2</sub></span><span class="payda">r<sub>1</sub></span></span> = (<span class="kesir"><span class="pay">[X]<sub>2</sub></span><span class="payda">[X]<sub>1</sub></span></span>)<sup>x</sup> · (<span class="kesir"><span class="pay">[Y]<sub>2</sub></span><span class="payda">[Y]<sub>1</sub></span></span>)<sup>y</sup></span>
                        eşitliğinde bilinen üs yerine yazılarak bilinmeyen bulunur.
                    </li>
                    <li><strong>Hız denkleminde olmayan madde:</strong> Sabit hacim ve sıcaklıkta kaba hız denkleminde yer almayan bir giren gaz eklendiğinde tepkime hızı <strong>değişmez</strong>.</li>
                </ul>
            </div>
        `
    },
    kim1121: {
        kod: "KİM.11.2.1 • Denge",
        soru: "1 Soru",
        baslik: "Tepkimelerin Tersinirliği",
        kazanim: "Tepkimelerin tersinir olabileceğine ilişkin bilimsel gözlem yapabilme.",
        icerik: `
            <div class="not-bolum">
                <h3>1. Tersinmez ve Tersinir Tepkimeler</h3>
                <div class="iki-sutun">
                    <div class="bilgi-karti kirmizi">
                        <span class="kart-baslik">Tersinmez (Tek Yönlü: <span class="mat">→</span>)</span>
                        <p>Girenler ürünlere dönüşür; ürünler aynı koşullarda kendiliğinden tekrar girenlere dönmez.</p>
                        <p><strong>•</strong> Girenlerden en az biri <strong>tamamen tükenir</strong> (%100 verim / tam verimli).</p>
                        <p><strong>•</strong> Örnekler: Yanma tepkimeleri, aktif metalin asitle tepkimesi, açık kapta gaz çıkışı olan tepkimeler.</p>
                        <p><span class="mat">CH<sub>4</sub>(g) + 2 O<sub>2</sub>(g) → CO<sub>2</sub>(g) + 2 H<sub>2</sub>O(g)</span></p>
                        <p><span class="mat">Zn(k) + 2 HCl(suda) → ZnCl<sub>2</sub>(suda) + H<sub>2</sub>(g)</span></p>
                    </div>
                    <div class="bilgi-karti yesil">
                        <span class="kart-baslik">Tersinir (Çift Yönlü: <span class="mat">⇌</span>)</span>
                        <p>Uygun koşullarda hem <strong>ileri</strong> (giren → ürün) hem <strong>geri</strong> (ürün → giren) yönde ilerleyebilir.</p>
                        <p><strong>•</strong> Maddelerden <strong>hiçbiri tamamen tükenmez</strong>; kapta girenler ve ürünler birlikte bulunur (%100 verimli değildir).</p>
                        <p><strong>•</strong> İleri ve geri hız eşitlendiğinde sistem <strong>dinamik dengeye</strong> ulaşır (<span class="mat">r<sub>ileri</sub> = r<sub>geri</sub> &gt; 0</span>).</p>
                        <p><span class="mat">N<sub>2</sub>(g) + 3 H<sub>2</sub>(g) ⇌ 2 NH<sub>3</sub>(g)</span></p>
                    </div>
                </div>
            </div>

            <div class="not-bolum">
                <h3>2. Fiziksel ve Kimyasal Tersinir Olay Örnekleri</h3>
                <div class="tablo-sarici">
                    <table class="not-tablo">
                        <thead>
                            <tr>
                                <th>Tür</th>
                                <th>Tersinir Denklem</th>
                                <th>Gözlem Özelliği (Kapalı Kap, Sabit T)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Fiziksel</strong></td>
                                <td><span class="mat">H<sub>2</sub>O(s) ⇌ H<sub>2</sub>O(g)</span></td>
                                <td>Buharlaşma ve yoğunlaşma eşit hızda sürer; sıvı seviyesi ve buhar basıncı sabit kalır.</td>
                            </tr>
                            <tr>
                                <td><strong>Fiziksel</strong></td>
                                <td><span class="mat">I<sub>2</sub>(k) ⇌ I<sub>2</sub>(g)</span></td>
                                <td>Süblimleşme ve kırağılaşma aynı anda sürer; mor renk tonu sabitlenir.</td>
                            </tr>
                            <tr>
                                <td><strong>Fiziksel</strong></td>
                                <td><span class="mat">NaCl(k) ⇌ Na<sup>+</sup>(suda) + Cl<sup>−</sup>(suda)</span></td>
                                <td>Doymuş çözeltide çözünme ve çökelme eşit hızda devam eder; katı kütlesi sabit kalır.</td>
                            </tr>
                            <tr>
                                <td><strong>Kimyasal</strong></td>
                                <td><span class="mat">N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2 NO<sub>2</sub>(g)</span></td>
                                <td>Renksiz <span class="mat">N<sub>2</sub>O<sub>4</sub></span> ile kahverengi <span class="mat">NO<sub>2</sub></span> birlikte bulunur; renk ve basınç sabitlenir.</td>
                            </tr>
                            <tr>
                                <td><strong>Kimyasal</strong></td>
                                <td><span class="mat">CaCO<sub>3</sub>(k) ⇌ CaO(k) + CO<sub>2</sub>(g)</span></td>
                                <td>Kapalı kapta gaz kaçamadığı için tersinirdir; açık kapta ise tek yönlüdür.</td>
                            </tr>
                            <tr>
                                <td><strong>Kimyasal</strong></td>
                                <td><span class="mat">CH<sub>3</sub>COOH(suda) + H<sub>2</sub>O(s) ⇌ CH<sub>3</sub>COO<sup>−</sup>(suda) + H<sub>3</sub>O<sup>+</sup>(suda)</span></td>
                                <td>Zayıf asit suda kısmen iyonlaşır; hem molekül hem iyonlar bir arada bulunur.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="not-bolum">
                <h3>3. Gözlem Şartları: Makroskobik ve Mikroskobik Bakış</h3>
                <div class="formul-kutusu">
                    <div class="formul-ana">Gözlem Koşulu: &nbsp; Kapalı Kap &nbsp;+&nbsp; Sabit Sıcaklık &nbsp;&nbsp;⇒&nbsp;&nbsp; r<sub>ileri</sub> = r<sub>geri</sub> &gt; 0</div>
                    <div class="formul-aciklama">Açık kapta gaz çıkışı olursa geri tepkime gerçekleşemeyeceği için sistem tersinirliğini koruyamaz.</div>
                </div>
                <div class="iki-sutun">
                    <div class="bilgi-karti pembe">
                        <span class="kart-baslik">Makroskobik (Gözlenebilir) Düzey</span>
                        <p>Dışarıdan ölçülebilen <strong>renk, basınç, sıcaklık, derişim, pH ve elektrik iletkenliği</strong> gibi özellikler başlangıçta değişir; belirli bir süre sonra <strong>sabit kalır</strong>.</p>
                        <p>Bu özelliklerin sabitlenmesi tepkimenin tersinir dengede olduğunu takip etmek için kullanılır.</p>
                    </div>
                    <div class="bilgi-karti mavi">
                        <span class="kart-baslik">Mikroskobik (Tanecik) Düzeyi</span>
                        <p>Gözlenen özellikler sabit kalsa da tepkime <strong>durmamıştır</strong>; ileri ve geri dönüşümler aynı anda ve eşit hızda kesintisiz sürer.</p>
                        <p>Bu nedenle tersinir denge durağan (statik) değil, <strong>dinamiktir</strong>.</p>
                    </div>
                </div>
            </div>

            <div class="not-bolum">
                <h3>4. Zamanla Değişim Grafikleri</h3>
                <div class="iki-sutun">
                    <div class="bilgi-karti pembe">
                        <span class="kart-baslik">Hız – Zaman Grafiği</span>
                        <svg viewBox="0 0 320 195" style="width: 100%; height: auto; display: block;">
                            <line x1="42" y1="162" x2="296" y2="162" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="296,158 304,162 296,166" fill="#94a3b8" />
                            <line x1="42" y1="162" x2="42" y2="20" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="38,22 42,14 46,22" fill="#94a3b8" />
                            <line x1="190" y1="100" x2="190" y2="162" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,4" />
                            <path d="M 42 38 C 72 78, 125 100, 190 100 L 286 100" fill="none" stroke="#f472b6" stroke-width="2.6" />
                            <path d="M 42 162 C 72 122, 125 100, 190 100" fill="none" stroke="#38bdf8" stroke-width="2.6" />
                            <path d="M 190 100 L 286 100" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="6,5" />
                            <circle cx="190" cy="100" r="3.8" fill="#fbbf24" />
                            <text x="50" y="20" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Hız (r)</text>
                            <text x="20" y="42" fill="#f472b6" font-size="10.5" font-family="Arial, sans-serif">r<tspan dy="3" font-size="7.5">0</tspan></text>
                            <text x="150" y="190" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Zaman (t)</text>
                            <text x="26" y="166" fill="#94a3b8" font-size="10" font-family="Arial, sans-serif">0</text>
                            <text x="184" y="177" fill="#94a3b8" font-size="10" font-family="Arial, sans-serif">t<tspan dy="3" font-size="7.5">d</tspan></text>
                            <text x="86" y="58" fill="#f472b6" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">r<tspan dy="3" font-size="7.5">ileri</tspan></text>
                            <text x="86" y="144" fill="#38bdf8" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">r<tspan dy="3" font-size="7.5">geri</tspan></text>
                            <text x="238" y="88" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">r<tspan dy="3" font-size="7.5">ileri</tspan><tspan dy="-3"> = r</tspan><tspan dy="3" font-size="7.5">geri</tspan></text>
                        </svg>
                        <p style="font-size: 0.85rem; color: #cbd5e1;">
                            İleri hız azalır, geri hız <span class="mat">0</span>'dan artar; <span class="mat">t<sub>d</sub></span> anında sıfırdan büyük ortak bir değerde <strong>eşitlenirler</strong>.
                        </p>
                    </div>

                    <div class="bilgi-karti yesil">
                        <span class="kart-baslik">Derişim – Zaman Grafiği</span>
                        <svg viewBox="0 0 320 195" style="width: 100%; height: auto; display: block;">
                            <line x1="42" y1="162" x2="296" y2="162" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="296,158 304,162 296,166" fill="#94a3b8" />
                            <line x1="42" y1="162" x2="42" y2="20" stroke="#94a3b8" stroke-width="1.8" />
                            <polygon points="38,22 42,14 46,22" fill="#94a3b8" />
                            <line x1="190" y1="44" x2="190" y2="162" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,4" />
                            <path d="M 42 36 C 72 90, 125 118, 190 118 L 286 118" fill="none" stroke="#f472b6" stroke-width="2.6" />
                            <path d="M 42 162 C 72 104, 125 68, 190 68 L 286 68" fill="none" stroke="#38bdf8" stroke-width="2.6" />
                            <text x="50" y="20" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Derişim (M)</text>
                            <text x="150" y="190" fill="#cbd5e1" font-size="11" font-family="Arial, sans-serif">Zaman (t)</text>
                            <text x="26" y="166" fill="#94a3b8" font-size="10" font-family="Arial, sans-serif">0</text>
                            <text x="184" y="177" fill="#94a3b8" font-size="10" font-family="Arial, sans-serif">t<tspan dy="3" font-size="7.5">d</tspan></text>
                            <text x="238" y="59" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">Ürünler</text>
                            <text x="238" y="135" text-anchor="middle" fill="#f472b6" font-size="10.5" font-weight="bold" font-family="Arial, sans-serif">Girenler</text>
                        </svg>
                        <p style="font-size: 0.85rem; color: #cbd5e1;">
                            Girenler <strong>sıfıra inmez</strong>; <span class="mat">t<sub>d</sub></span> anından sonra her iki maddenin derişimi <strong>sabit</strong> kalır (eşit olmak zorunda değildir).
                        </p>
                    </div>
                </div>
            </div>

            <div class="not-bolum">
                <h3>5. Adım Adım Bilimsel Gözlem Örneği</h3>
                <div class="ornek-kutusu">
                    <div class="ornek-tepkime">N<sub>2</sub>O<sub>4</sub>(g) &nbsp;<span style="color: #94a3b8;">(renksiz)</span>&nbsp; ⇌ &nbsp;2 NO<sub>2</sub>(g) &nbsp;<span style="color: #f59e0b;">(kahverengi)</span> &nbsp;&nbsp;(kapalı cam kap, sabit T)</div>
                    <p class="cozum-adim"><strong>1. Adım (Başlangıç — sadece <span class="mat">N<sub>2</sub>O<sub>4</sub></span>):</strong> Kapta yalnızca renksiz <span class="mat">N<sub>2</sub>O<sub>4</sub></span> gazı vardır. İleri tepkime hızı en yüksek, geri tepkime hızı <span class="mat">0</span>'dır.</p>
                    <p class="cozum-adim"><strong>2. Adım (Renk ve Basınç Değişimi):</strong> <span class="mat">N<sub>2</sub>O<sub>4</sub></span> ayrışıp <span class="mat">NO<sub>2</sub></span> oluştukça gaz rengi kahverengiye döner. <span class="mat">1 mol</span> gazdan <span class="mat">2 mol</span> gaz oluştuğundan sabit hacimli kapta toplam basınç yükselir.</p>
                    <p class="cozum-adim"><strong>3. Adım (Sabitleşme Anı):</strong> Oluşan <span class="mat">NO<sub>2</sub></span> tanecikleri birleşerek geri yönde tekrar <span class="mat">N<sub>2</sub>O<sub>4</sub></span> oluşturur. <span class="mat">t<sub>d</sub></span> anında ileri ve geri hızlar eşitlenir; renk tonu ve basınç <strong>sabit kalır</strong>.</p>
                    <p class="cozum-adim"><strong>4. Adım (Ters Yönden Gözlem):</strong> Aynı koşullarda kaba bu kez sadece kahverengi <span class="mat">NO<sub>2</sub></span> konulursa renk bir miktar açılır, basınç düşer ve sonunda kapta yine her iki gaz birlikte bulunur.</p>
                    <p class="cozum-sonuc"><strong>Yorum:</strong> Hem ileri hem geri yönden başlatıldığında hiçbir maddenin tükenmemesi ve renk ile basıncın sabit kalması, tepkimenin <strong>tersinir</strong> olduğunu gösteren doğrudan bilimsel gözlemlerdir.</p>
                </div>
            </div>

            <div class="dikkat-kutusu">
                <strong class="uyari-baslik">Önemli Noktalar</strong>
                <ul class="not-madde-listesi">
                    <li><strong>Durma yanılgısı:</strong> Gözlenen özelliklerin sabitlenmesi tepkimenin durduğu anlamına gelmez; ileri ve geri tepkimeler aynı hızda sürekli devam eder (<span class="mat">r<sub>ileri</sub> = r<sub>geri</sub> &gt; 0</span>).</li>
                    <li><strong>Miktar ≠ Hız:</strong> Sabitleşme anında eşit olan tek şey <strong>hızlardır</strong>. Girenler ile ürünlerin mol sayısı veya derişimleri birbirine eşit olmak zorunda değildir; yalnızca sabit kalır.</li>
                    <li><strong>Açık kap etkisi:</strong> Gaz içeren bir tepkime açık kapta yapılırsa oluşan gaz kaçacağı için tepkime tersinmez hâle gelir (<span class="mat">CaCO<sub>3</sub></span> örneği).</li>
                    <li><strong>Katalizörün etkisi:</strong> Katalizör hem ileri hem geri hızı artırarak sabit duruma daha kısa sürede ulaşılmasını sağlar; kapta bulunan giren ve ürün miktarlarını değiştirmez.</li>
                </ul>
            </div>
        `
    }
};

// MERHABA butonuna basılınca ana sayfayı açar
function arayuzuAc() {
    document.getElementById("giris-ekrani").classList.add("gizli");
    document.getElementById("ders-ekrani").classList.remove("gizli");
}

// Başa dön butonuna basılınca MERHABA ekranına döner
function giriseDon() {
    document.getElementById("ders-ekrani").classList.add("gizli");
    document.getElementById("not-alani").classList.add("gizli");
    document.getElementById("giris-ekrani").classList.remove("gizli");
}

// Sağ üstteki simgeden profil ekranını açar
function profiliAc() {
    document.getElementById("ders-ekrani").classList.add("gizli");
    document.getElementById("profil-ekrani").classList.remove("gizli");

    const kayitliIsim = localStorage.getItem("kullaniciIsim") || "";
    document.getElementById("kullanici-isim").value = kayitliIsim;

    isimDegisti();
    avatarDurumunuGuncelle();
    tabloyuGuncelle();
}

// Profilden veya Kimya listesinden ana sayfaya döner
function anaSayfayaDon() {
    document.getElementById("profil-ekrani").classList.add("gizli");
    document.getElementById("kimya-ekrani").classList.add("gizli");
    document.getElementById("kimya-konu-ekrani").classList.add("gizli");
    document.getElementById("not-alani").classList.add("gizli");
    document.getElementById("ders-ekrani").classList.remove("gizli");
}

// İsmi tarayıcı hafızasına (localStorage) kaydeder ve Kaydet butonunu gizler
function ismiKaydet() {
    const isim = document.getElementById("kullanici-isim").value.trim();
    localStorage.setItem("kullaniciIsim", isim);

    const kaydetBtn = document.getElementById("isim-kaydet-btn");
    const mesaj = document.getElementById("kayit-mesaji");

    if (isim) {
        kaydetBtn.classList.add("gizli");
        mesaj.textContent = "İsim kaydedildi.";
    } else {
        kaydetBtn.classList.remove("gizli");
        mesaj.textContent = "İsim temizlendi.";
    }
}

// İsim kutusu değiştirildiğinde Kaydet butonunu tekrar gösterir, aynıysa gizler
function isimDegisti() {
    const girilen = document.getElementById("kullanici-isim").value.trim();
    const kayitli = localStorage.getItem("kullaniciIsim") || "";
    const kaydetBtn = document.getElementById("isim-kaydet-btn");

    document.getElementById("kayit-mesaji").textContent = "";

    if (kayitli && girilen === kayitli) {
        kaydetBtn.classList.add("gizli");
    } else {
        kaydetBtn.classList.remove("gizli");
    }
}

// Seçilen profil fotoğrafını kaydeder ve günceller
function avatarSec(tur) {
    localStorage.setItem("profilAvatar", tur);
    avatarDurumunuGuncelle();
}

// Seçili avatarı hem seçim kutularında hem sağ üst profil simgesinde gösterir
function avatarDurumunuGuncelle() {
    const secili = localStorage.getItem("profilAvatar");
    const kizBtn = document.getElementById("avatar-kiz");
    const erkekBtn = document.getElementById("avatar-erkek");
    const profilBtn = document.querySelector(".profil-simgesi");

    if (!kizBtn || !erkekBtn || !profilBtn) return;

    kizBtn.classList.toggle("secili", secili === "kiz");
    erkekBtn.classList.toggle("secili", secili === "erkek");

    if (secili === "kiz" || secili === "erkek") {
        const seciliSvg = document.getElementById("avatar-" + secili).querySelector("svg");
        profilBtn.innerHTML = seciliSvg.outerHTML;
    }
}

// Kayıtlı doğru/yanlış verilerini okur
function istatistikleriGetir() {
    const varsayilan = {
        kimya: { dogru: 0, yanlis: 0 },
        fizik: { dogru: 0, yanlis: 0 },
        biyoloji: { dogru: 0, yanlis: 0 }
    };

    try {
        const veri = localStorage.getItem("dersIstatistik");
        return veri ? JSON.parse(veri) : varsayilan;
    } catch (e) {
        return varsayilan;
    }
}

// Profil tablosundaki doğru, yanlış ve ortalama hücrelerini günceller
function tabloyuGuncelle() {
    const veriler = istatistikleriGetir();
    const dersler = ["kimya", "fizik", "biyoloji"];

    dersler.forEach((ders) => {
        const dogru = veriler[ders].dogru;
        const yanlis = veriler[ders].yanlis;
        const toplam = dogru + yanlis;
        const ortalama = toplam > 0 ? "%" + Math.round((dogru / toplam) * 100) : "—";

        document.getElementById(ders + "-dogru").textContent = dogru;
        document.getElementById(ders + "-yanlis").textContent = yanlis;
        document.getElementById(ders + "-ort").textContent = ortalama;
    });
}

// İleride soru çözdükçe tabloya kayıt eklemek için hazır fonksiyon
function sonucEkle(ders, dogruMu) {
    const veriler = istatistikleriGetir();
    if (!veriler[ders]) return;

    if (dogruMu) {
        veriler[ders].dogru += 1;
    } else {
        veriler[ders].yanlis += 1;
    }

    localStorage.setItem("dersIstatistik", JSON.stringify(veriler));
}

// Ders kartı seçimi
function dersSec(ders) {
    const notAlani = document.getElementById("not-alani");
    const baslik = document.getElementById("not-baslik");
    const icerik = document.getElementById("not-icerik");

    if (ders === "kimya") {
        notAlani.classList.add("gizli");
        document.getElementById("ders-ekrani").classList.add("gizli");
        document.getElementById("kimya-ekrani").classList.remove("gizli");
        return;
    }

    notAlani.classList.remove("gizli");

    if (ders === "fizik") {
        baslik.textContent = "Fizik Notları";
        icerik.textContent = "Bir sonraki adımda burayı dolduracağız.";
    } else if (ders === "biyoloji") {
        baslik.textContent = "Biyoloji Notları";
        icerik.textContent = "Bir sonraki adımda burayı dolduracağız.";
    }
}

// Kimya konularından birine tıklanınca o konunun sayfasını açar
function kimyaKonuAc(konuId) {
    const konu = kimyaKonulari[konuId];
    if (!konu) return;

    document.getElementById("kimya-konu-kod").textContent = konu.kod;
    document.getElementById("kimya-konu-soru").textContent = konu.soru;
    document.getElementById("kimya-konu-baslik").textContent = konu.baslik;
    document.getElementById("kimya-konu-kazanim").textContent = konu.kazanim;
    document.getElementById("kimya-konu-icerik").innerHTML = konu.icerik;

    document.getElementById("kimya-ekrani").classList.add("gizli");
    document.getElementById("kimya-konu-ekrani").classList.remove("gizli");
    window.scrollTo(0, 0);
}

// Seçili konu sayfasından Kimya konular listesine geri döner
function kimyaKonularinaDon() {
    document.getElementById("kimya-konu-ekrani").classList.add("gizli");
    document.getElementById("kimya-ekrani").classList.remove("gizli");
}

// Sayfa açıldığında kayıtlı avatar varsa sağ üstte gösterir
window.addEventListener("DOMContentLoaded", avatarDurumunuGuncelle);