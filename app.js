// 切換互動演練分頁（修正事件參數相容性）
function switchTab(e, tabId) {
  document.querySelectorAll(".demo-box").forEach((el) => el.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach((el) => el.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  if (e && e.currentTarget) {
    e.currentTarget.classList.add("active");
  }
}

// 切換架構區「白話流程圖 / 程式碼片段」顯示
function toggleCodeView() {
  const plainEl = document.getElementById("logic-plain");
  const codeEl = document.getElementById("logic-code");
  const isShowingCode = codeEl.style.display === "block";

  codeEl.style.display = isShowingCode ? "none" : "block";
  plainEl.style.display = isShowingCode ? "block" : "none";
}

// 情境一：企業 BCC 供應鏈劫持模擬
function runBccSimulation() {
  const amount = Number(document.getElementById("bcc-amount").value || 0);
  const status = document.getElementById("bcc-status").value;
  const resultEl = document.getElementById("bcc-result");
  const latency = (Math.random() * 45 + 95).toFixed(1); // 模擬 <150ms 推論

  if (status === "changed") {
    resultEl.innerHTML = `
      <div class="alert-red">
        <strong>🔴 高風險警示（GNN 風險分數：0.91｜推論延遲：${latency} ms）</strong>
        <p style="margin-top:8px;font-size:14px;">
          偵測到異常拓撲特徵：<code>BCC_SUPPLIER_ACCOUNT_MISMATCH</code> 與下游多層人頭節點關聯（A→B→C→D）。
        </p>
        <ul style="margin:10px 0 0 18px;font-size:13px;">
          <li><strong>FL 引擎模式：</strong>行內歷史 + 165 情資備援（87% 基準）＋ 跨行聯防增益（96%）</li>
          <li><strong>處置動作：</strong>暫緩出帳，要求<strong>兩位企業授權主管插入實體/行動憑證多因子解鎖</strong>（若主管不在場，啟動 24H 企金專線視訊覆核發放單次特許 OTP）。</li>
        </ul>
      </div>
    `;
  } else {
    resultEl.innerHTML = `
      <div class="alert-green">
        <strong>🟢 低風險正常交易（GNN 風險分數：0.08｜推論延遲：${latency} ms）</strong>
        <p style="margin-top:8px;font-size:14px;">
          受款帳戶符合既有供應鏈圖譜常態往來邊緣，AI 初篩自動放行（NT$ ${amount.toLocaleString()}），零干擾企業營運調度。
        </p>
      </div>
    `;
  }
}

// 情境二：熟齡非對稱資訊驗證模擬
function startAsymmetricTest() {
  const resultEl = document.getElementById("elder-result");
  resultEl.innerHTML = `
    <div class="alert-yellow">
      <strong>🟡 RAG 溫情關懷與 60 秒冷靜思考提醒</strong>
      <p style="margin-top:6px;font-size:14px;">
        「陳大哥您好，這筆 85 萬元款項金額較高，近期常有假投資群組教導以『匯給親戚』規避詢問。請您先冷靜思考 60 秒，並協助核對以下親戚姓名（若皆非您的親戚請選『以上皆非』）：」
      </p>
      <div style="margin-top:10px;">
        <button class="option-btn" onclick="checkAsymmetricChoice('林建國', false)">A. 林建國（系統生成錯誤干擾項）</button>
        <button class="option-btn" onclick="checkAsymmetricChoice('陳美玲', false)">B. 陳美玲（系統生成錯誤干擾項）</button>
        <button class="option-btn" onclick="checkAsymmetricChoice('張志明', false)">C. 張志明（系統生成錯誤干擾項）</button>
        <button class="option-btn" onclick="checkAsymmetricChoice('以上皆非', true)">D. 以上皆非</button>
      </div>
    </div>
  `;
}

function checkAsymmetricChoice(choice, isValid) {
  const resultEl = document.getElementById("elder-result");
  if (!isValid) {
    resultEl.innerHTML = `
      <div class="alert-red">
        <strong>🚨 觸發最高級別紅燈！客戶勾選錯誤親戚名字（${choice}）</strong>
        <p style="margin-top:8px;font-size:14px;">
          判定客戶可能正受詐騙集團話術遙控、為求快速放行而隨意勾選。
        </p>
        <p style="margin-top:6px;font-size:14px;">
          <strong>系統處置：</strong>立即鎖定交易並強制轉接<strong>真人客服 / 分行行員溫暖關懷介入</strong>，協助聯繫家屬或 165 查證！
        </p>
      </div>
    `;
  } else {
    resultEl.innerHTML = `
      <div class="alert-green">
        <strong>✅ 通過非對稱資訊驗證（選擇：以上皆非）</strong>
        <p style="margin-top:8px;font-size:14px;">
          客戶具備自主判斷能力，未隨意勾選錯誤姓名。系統完成 60 秒冷靜期提示與 165 防詐案例宣導後，進入下一步確認。
        </p>
      </div>
    `;
  }
}

// 情境三：165 爭議帳戶白名單申訴還原
function runWhitelistAppeal() {
  const acc = document.getElementById("wl-account").value.trim();
  const doc = document.getElementById("wl-doc").value.trim();
  const resultEl = document.getElementById("wl-result");

  if (!doc) {
    resultEl.innerHTML = `
      <div class="alert-red">
        <strong>⚠️ 退件：缺少商業合法合約或發票憑證</strong>
        <p style="margin-top:6px;font-size:14px;">請檢附有效合約編號或交易憑證，方可進入法遵快速白名單審核通道。</p>
      </div>
    `;
    return;
  }

  resultEl.innerHTML = `
    <div class="alert-green">
      <strong>🟢 白名單申訴還原完成（法遵快速審核通過）</strong>
      <ul style="margin:8px 0 0 18px;font-size:14px;">
        <li><strong>還原帳戶：</strong>${acc}</li>
        <li><strong>核實憑證：</strong>${doc}</li>
        <li><strong>系統狀態：</strong>已解除誤列詐欺警示並寫入企業白名單權重，確保正常商業貨款順暢往來。</li>
      </ul>
    </div>
  `;
}

// 財務 ROI 動態試算器
function updateRoi() {
  const ratio = Number(document.getElementById("efficiency-slider").value) / 100;
  const laborSave = Math.round(2400 * ratio);
  const legalSave = Math.round(1200 * ratio);
  const totalBenefit = laborSave + legalSave;
  const hours = Math.round(30000 * ratio).toLocaleString();
  const annualOpsCost = 900;
  const netAnnual = totalBenefit - annualOpsCost;

  const labelEl = document.getElementById("scenario-label");
  if (ratio === 0.5) {
    labelEl.textContent = "50% 最保守情境（效益減半）";
  } else if (ratio === 1.0) {
    labelEl.textContent = "100% 理想基準情境";
  } else {
    labelEl.textContent = `${Math.round(ratio * 100)}% 穩健情境`;
  }

  document.getElementById("roi-labor").textContent = `NT$ ${laborSave.toLocaleString()} 萬`;
  document.getElementById("roi-hours").textContent = `全台 125 分行年省 ${hours} 人時`;
  document.getElementById("roi-legal").textContent = `NT$ ${legalSave.toLocaleString()} 萬`;
  document.getElementById("roi-total").textContent = `NT$ ${totalBenefit.toLocaleString()} 萬`;

  if (ratio <= 0.5) {
    document.getElementById("roi-payback").textContent = "18 個月內損益平衡";
    document.getElementById("roi-breakeven").textContent = `年淨效益 NT$ ${netAnnual} 萬（保守達標）`;
  } else if (ratio === 1.0) {
    document.getElementById("roi-payback").textContent = "首年 ROI 300%~320%";
    document.getElementById("roi-breakeven").textContent = `年淨效益 NT$ ${netAnnual} 萬（約 4 個月回本）`;
  } else {
    document.getElementById("roi-payback").textContent = `首年 ROI ~${Math.round((netAnnual / 900) * 100)}%`;
    document.getElementById("roi-breakeven").textContent = `年淨效益 NT$ ${netAnnual} 萬（約 8~10 個月回本）`;
  }
}
