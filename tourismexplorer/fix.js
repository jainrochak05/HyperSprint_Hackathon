const fs = require('fs');
let code = fs.readFileSync('src/frontend/NewComponent.jsx', 'utf8');

// Replace inner escaped backticks with single quotes or proper escaping
code = code.replace(/\\\`<img src="\\\$\\{img\\}" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none'" \/\\\`/g, "'<img src=\"' + img + '\" alt=\"\" style=\"width:100%;height:100%;object-fit:cover;display:block;\" onerror=\"this.style.display=\\'none\\'\" />'");

code = code.replace(/\\\`<p style="margin:0 0 12px;font-size:12px;color:#4b5563;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">\\\$\\{desc\\} \\\$\\{e.wikiUrl \\? \\\`<a href="\\\$\\{e.wikiUrl\\}" target="_blank" rel="noopener" style="color:#6366f1;font-weight:600;text-decoration:none;">Read more →<\\/a>\\\` : ''\\}<\\/p>\\\`/g, "'<p style=\"margin:0 0 12px;font-size:12px;color:#4b5563;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;\">' + desc + ' ' + (e.wikiUrl ? '<a href=\"' + e.wikiUrl + '\" target=\"_blank\" rel=\"noopener\" style=\"color:#6366f1;font-weight:600;text-decoration:none;\">Read more →</a>' : '') + '</p>'");

fs.writeFileSync('src/frontend/NewComponent.jsx', code);
