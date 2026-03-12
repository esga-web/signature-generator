function getCountryData(code){
  const countries = {
    ca:{flag:"🇨🇦",prefix:"+1"},
    us:{flag:"🇺🇸",prefix:"+1"},
    fr:{flag:"🇫🇷",prefix:"+33"},
    gb:{flag:"🇬🇧",prefix:"+44"}
  };
  return countries[code] || countries.ca;
}

function formatPhone(raw, code){
  const data = getCountryData(code);
  let digits = (raw || "").replace(/\D/g, "");
  if((code === "ca" || code === "us") && digits.length === 11 && digits.startsWith("1")){
    digits = digits.substring(1);
  }
  if((code === "ca" || code === "us") && digits.length === 10){
    return `${data.flag} ${data.prefix} (${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  }
  if(digits.length === 0){
    return `${data.flag} ${data.prefix}`;
  }
  return `${data.flag} ${data.prefix} ${digits}`;
}

function buildEmail(){
  const local = (document.getElementById("emailLocal").value || "").trim().toLowerCase();
  const clean = local.replace(/[^a-z0-9._-]/g, "");
  return clean ? `${clean}@esgasoccer.org` : "firstname@esgasoccer.org";
}

function buildName(){
  const first = (document.getElementById("firstName").value || "").trim();
  const last = (document.getElementById("lastName").value || "").trim();
  return `${first} ${last}`.trim() || "Your Name";
}

function updatePreview(){
  document.getElementById("out_name").textContent = buildName();
  document.getElementById("out_role1").textContent = document.getElementById("role1").value || "";
  document.getElementById("out_role2").textContent = document.getElementById("role2").value || "";
  document.getElementById("out_email").textContent = buildEmail();
  document.getElementById("out_phone").textContent = formatPhone(
    document.getElementById("phone").value,
    document.getElementById("country").value
  );
}

function downloadPNG(){
  updatePreview();
  html2canvas(document.getElementById("signature"), {scale:2}).then(function(canvas){
    const link = document.createElement("a");
    link.download = "esga_signature.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}

document.addEventListener("DOMContentLoaded", function(){
  ["firstName","lastName","role1","role2","emailLocal","phone","country"].forEach(function(id){
    const el = document.getElementById(id);
    if(el){
      el.addEventListener("input", updatePreview);
      el.addEventListener("change", updatePreview);
    }
  });
  updatePreview();
});
