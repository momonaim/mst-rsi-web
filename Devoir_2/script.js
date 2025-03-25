testButton.addEventListener('click', function () {
    let regexInput = document.getElementById('regex').value.trim();
    const globalOption = document.getElementById('global').checked;
    const ignoreCaseOption = document.getElementById('ignoreCase').checked;
    const testString = document.getElementById('testString').value;
    const action = document.querySelector('input[name="action"]:checked').value;
    const replaceWith = document.getElementById('replaceWith').value;
    const resultTextarea = document.getElementById('result');

    try {
        if (regexInput.startsWith("/") && regexInput.endsWith("/")) {
            regexInput = regexInput.slice(1, -1);
        }

        // Construction des options
        let options = '';
        if (globalOption) options += 'g';
        if (ignoreCaseOption) options += 'i';

        // Création de la regex
        const regex = new RegExp(regexInput, options);

        if (action === 'extract') {
            // Extraction des correspondances
            const matches = testString.match(regex);

            if (matches) {
                let resultText = 'Correspondances trouvées : ' + matches.join(', ');
                resultTextarea.value = resultText;
            } else {
                resultTextarea.value = 'Aucune correspondance trouvée.';
            }
        } else {
            // Remplacement
            const replacedString = testString.replace(regex, replaceWith);
            resultTextarea.value = `Chaîne modifiée : ${replacedString}`;
        }
    } catch (e) {
        resultTextarea.value = `Erreur : ${e.message}\n\nVérifiez votre expression régulière.`;
    }
});

// Gestion de l'affichage du champ de remplacement
document.querySelectorAll('input[name="action"]').forEach(radio => {
    radio.addEventListener('change', function () {
        document.getElementById('replaceWith').style.display =
            this.value === 'replace' ? 'inline-block' : 'none';
    });
});