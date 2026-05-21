var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_fogo_2022_2 = new ol.format.GeoJSON();
var features_fogo_2022_2 = format_fogo_2022_2.readFeatures(json_fogo_2022_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_fogo_2022_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_fogo_2022_2.addFeatures(features_fogo_2022_2);
var lyr_fogo_2022_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_fogo_2022_2, 
                style: style_fogo_2022_2,
                popuplayertitle: 'fogo_2022',
                interactive: true,
                title: '<img src="styles/legend/fogo_2022_2.png" /> fogo_2022'
            });
var format_fogo_2023_3 = new ol.format.GeoJSON();
var features_fogo_2023_3 = format_fogo_2023_3.readFeatures(json_fogo_2023_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_fogo_2023_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_fogo_2023_3.addFeatures(features_fogo_2023_3);
var lyr_fogo_2023_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_fogo_2023_3, 
                style: style_fogo_2023_3,
                popuplayertitle: 'fogo_2023',
                interactive: true,
                title: '<img src="styles/legend/fogo_2023_3.png" /> fogo_2023'
            });
var format_fogo_2024_4 = new ol.format.GeoJSON();
var features_fogo_2024_4 = format_fogo_2024_4.readFeatures(json_fogo_2024_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_fogo_2024_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_fogo_2024_4.addFeatures(features_fogo_2024_4);
var lyr_fogo_2024_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_fogo_2024_4, 
                style: style_fogo_2024_4,
                popuplayertitle: 'fogo_2024',
                interactive: true,
                title: '<img src="styles/legend/fogo_2024_4.png" /> fogo_2024'
            });
var format_LimiteMunicipal_5 = new ol.format.GeoJSON();
var features_LimiteMunicipal_5 = format_LimiteMunicipal_5.readFeatures(json_LimiteMunicipal_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimiteMunicipal_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteMunicipal_5.addFeatures(features_LimiteMunicipal_5);
var lyr_LimiteMunicipal_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteMunicipal_5, 
                style: style_LimiteMunicipal_5,
                popuplayertitle: 'Limite Municipal',
                interactive: true,
                title: '<img src="styles/legend/LimiteMunicipal_5.png" /> Limite Municipal'
            });
var format_UnidadesdeConservao_6 = new ol.format.GeoJSON();
var features_UnidadesdeConservao_6 = format_UnidadesdeConservao_6.readFeatures(json_UnidadesdeConservao_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnidadesdeConservao_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnidadesdeConservao_6.addFeatures(features_UnidadesdeConservao_6);
var lyr_UnidadesdeConservao_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UnidadesdeConservao_6, 
                style: style_UnidadesdeConservao_6,
                popuplayertitle: 'Unidades de Conservação',
                interactive: true,
    title: 'Unidades de Conservação<br />\
    <img src="styles/legend/UnidadesdeConservao_6_0.png" /> Área de Proteção Ambiental<br />\
    <img src="styles/legend/UnidadesdeConservao_6_1.png" /> Estação Ecológica<br />\
    <img src="styles/legend/UnidadesdeConservao_6_2.png" /> Monumento Natural<br />\
    <img src="styles/legend/UnidadesdeConservao_6_3.png" /> Parque<br />\
    <img src="styles/legend/UnidadesdeConservao_6_4.png" /> Refúgio de Vida Silvestre<br />\
    <img src="styles/legend/UnidadesdeConservao_6_5.png" /> Reserva Particular do Patrimônio Natural<br />' });
var format_TerrasIndgenas_7 = new ol.format.GeoJSON();
var features_TerrasIndgenas_7 = format_TerrasIndgenas_7.readFeatures(json_TerrasIndgenas_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TerrasIndgenas_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TerrasIndgenas_7.addFeatures(features_TerrasIndgenas_7);
var lyr_TerrasIndgenas_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TerrasIndgenas_7, 
                style: style_TerrasIndgenas_7,
                popuplayertitle: 'Terras Indígenas',
                interactive: true,
                title: '<img src="styles/legend/TerrasIndgenas_7.png" /> Terras Indígenas'
            });
var format_Rodovias_8 = new ol.format.GeoJSON();
var features_Rodovias_8 = format_Rodovias_8.readFeatures(json_Rodovias_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rodovias_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rodovias_8.addFeatures(features_Rodovias_8);
var lyr_Rodovias_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rodovias_8, 
                style: style_Rodovias_8,
                popuplayertitle: 'Rodovias',
                interactive: true,
                title: '<img src="styles/legend/Rodovias_8.png" /> Rodovias'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_fogo_2022_2.setVisible(true);lyr_fogo_2023_3.setVisible(true);lyr_fogo_2024_4.setVisible(true);lyr_LimiteMunicipal_5.setVisible(true);lyr_UnidadesdeConservao_6.setVisible(true);lyr_TerrasIndgenas_7.setVisible(true);lyr_Rodovias_8.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_GoogleHybrid_1,lyr_fogo_2022_2,lyr_fogo_2023_3,lyr_fogo_2024_4,lyr_LimiteMunicipal_5,lyr_UnidadesdeConservao_6,lyr_TerrasIndgenas_7,lyr_Rodovias_8];
lyr_fogo_2022_2.set('fieldAliases', {'DN': 'DN', });
lyr_fogo_2023_3.set('fieldAliases', {'DN': 'DN', });
lyr_fogo_2024_4.set('fieldAliases', {'DN': 'DN', });
lyr_LimiteMunicipal_5.set('fieldAliases', {'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'SIGLA_UF': 'SIGLA_UF', 'CD_REGIA': 'CD_REGIA', 'NM_REGIA': 'NM_REGIA', 'SIGLA_RG': 'SIGLA_RG', 'CD_CONCU': 'CD_CONCU', 'NM_CONCU': 'NM_CONCU', 'AREA_KM2': 'AREA_KM2', });
lyr_UnidadesdeConservao_6.set('fieldAliases', {'uc_id': 'uc_id', 'cd_cnuc': 'cd_cnuc', 'wdpa_pid': 'wdpa_pid', 'nome_uc': 'nome_uc', 'cria_ano': 'cria_ano', 'cria_ato': 'cria_ato', 'outro_ato': 'outro_ato', 'pl_manejo': 'pl_manejo', 'co_gestor': 'co_gestor', 'quali_pol': 'quali_pol', 'ppgr': 'ppgr', 'ha_total': 'ha_total', 'ha_ato': 'ha_ato', 'esfera': 'esfera', 'uf': 'uf', 'municipio': 'municipio', 'org_gestor': 'org_gestor', 'grupo': 'grupo', 'categoria': 'categoria', 'cat_iucn': 'cat_iucn', 'amazonia': 'amazonia', 'caatinga': 'caatinga', 'cerrado': 'cerrado', 'matlantica': 'matlantica', 'pampa': 'pampa', 'pantanal': 'pantanal', 'marinho': 'marinho', 'situacao': 'situacao', 'limite': 'limite', 'rbiosfera': 'rbiosfera', 'NomeAbrev': 'NomeAbrev', });
lyr_TerrasIndgenas_7.set('fieldAliases', {'gid': 'gid', 'terrai_cod': 'terrai_cod', 'terrai_nom': 'terrai_nom', 'etnia_nome': 'etnia_nome', 'municipio_': 'municipio_', 'uf_sigla': 'uf_sigla', 'superficie': 'superficie', 'fase_ti': 'fase_ti', 'modalidade': 'modalidade', 'reestudo_t': 'reestudo_t', 'cr': 'cr', 'faixa_fron': 'faixa_fron', 'undadm_cod': 'undadm_cod', 'undadm_nom': 'undadm_nom', 'undadm_sig': 'undadm_sig', 'dominio_un': 'dominio_un', 'data_atual': 'data_atual', 'epsg': 'epsg', });
lyr_Rodovias_8.set('fieldAliases', {'geometriaa': 'geometriaa', 'tipovia': 'tipovia', 'jurisdicao': 'jurisdicao', 'administra': 'administra', 'concession': 'concession', 'revestimen': 'revestimen', 'operaciona': 'operaciona', 'situacaofi': 'situacaofi', 'canteirodi': 'canteirodi', 'nrpistas': 'nrpistas', 'nrfaixas': 'nrfaixas', 'trafego': 'trafego', 'tipopavime': 'tipopavime', 'nome': 'nome', });
lyr_fogo_2022_2.set('fieldImages', {'DN': 'Range', });
lyr_fogo_2023_3.set('fieldImages', {'DN': 'Range', });
lyr_fogo_2024_4.set('fieldImages', {'DN': 'Range', });
lyr_LimiteMunicipal_5.set('fieldImages', {'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'CD_REGIA': 'TextEdit', 'NM_REGIA': 'TextEdit', 'SIGLA_RG': 'TextEdit', 'CD_CONCU': 'TextEdit', 'NM_CONCU': 'TextEdit', 'AREA_KM2': 'TextEdit', });
lyr_UnidadesdeConservao_6.set('fieldImages', {'uc_id': 'TextEdit', 'cd_cnuc': 'TextEdit', 'wdpa_pid': 'TextEdit', 'nome_uc': 'TextEdit', 'cria_ano': 'TextEdit', 'cria_ato': 'TextEdit', 'outro_ato': 'TextEdit', 'pl_manejo': 'TextEdit', 'co_gestor': 'TextEdit', 'quali_pol': 'TextEdit', 'ppgr': 'TextEdit', 'ha_total': 'TextEdit', 'ha_ato': 'TextEdit', 'esfera': 'TextEdit', 'uf': 'TextEdit', 'municipio': 'TextEdit', 'org_gestor': 'TextEdit', 'grupo': 'TextEdit', 'categoria': 'TextEdit', 'cat_iucn': 'TextEdit', 'amazonia': 'TextEdit', 'caatinga': 'TextEdit', 'cerrado': 'TextEdit', 'matlantica': 'TextEdit', 'pampa': 'TextEdit', 'pantanal': 'TextEdit', 'marinho': 'TextEdit', 'situacao': 'TextEdit', 'limite': 'TextEdit', 'rbiosfera': 'TextEdit', 'NomeAbrev': 'TextEdit', });
lyr_TerrasIndgenas_7.set('fieldImages', {'gid': 'Range', 'terrai_cod': 'Range', 'terrai_nom': 'TextEdit', 'etnia_nome': 'TextEdit', 'municipio_': 'TextEdit', 'uf_sigla': 'TextEdit', 'superficie': 'TextEdit', 'fase_ti': 'TextEdit', 'modalidade': 'TextEdit', 'reestudo_t': 'TextEdit', 'cr': 'TextEdit', 'faixa_fron': 'TextEdit', 'undadm_cod': 'TextEdit', 'undadm_nom': 'TextEdit', 'undadm_sig': 'TextEdit', 'dominio_un': 'TextEdit', 'data_atual': 'TextEdit', 'epsg': 'Range', });
lyr_Rodovias_8.set('fieldImages', {'geometriaa': 'TextEdit', 'tipovia': 'TextEdit', 'jurisdicao': 'TextEdit', 'administra': 'TextEdit', 'concession': 'TextEdit', 'revestimen': 'TextEdit', 'operaciona': 'TextEdit', 'situacaofi': 'TextEdit', 'canteirodi': 'TextEdit', 'nrpistas': 'Range', 'nrfaixas': 'Range', 'trafego': 'TextEdit', 'tipopavime': 'TextEdit', 'nome': 'TextEdit', });
lyr_fogo_2022_2.set('fieldLabels', {'DN': 'inline label - always visible', });
lyr_fogo_2023_3.set('fieldLabels', {'DN': 'inline label - always visible', });
lyr_fogo_2024_4.set('fieldLabels', {'DN': 'inline label - always visible', });
lyr_LimiteMunicipal_5.set('fieldLabels', {'CD_MUN': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'CD_RGI': 'inline label - always visible', 'NM_RGI': 'inline label - always visible', 'CD_RGINT': 'inline label - always visible', 'NM_RGINT': 'inline label - always visible', 'CD_UF': 'inline label - always visible', 'NM_UF': 'inline label - always visible', 'SIGLA_UF': 'inline label - always visible', 'CD_REGIA': 'inline label - always visible', 'NM_REGIA': 'inline label - always visible', 'SIGLA_RG': 'inline label - always visible', 'CD_CONCU': 'inline label - always visible', 'NM_CONCU': 'inline label - always visible', 'AREA_KM2': 'inline label - always visible', });
lyr_UnidadesdeConservao_6.set('fieldLabels', {'uc_id': 'inline label - always visible', 'cd_cnuc': 'inline label - always visible', 'wdpa_pid': 'inline label - always visible', 'nome_uc': 'inline label - always visible', 'cria_ano': 'inline label - always visible', 'cria_ato': 'inline label - always visible', 'outro_ato': 'inline label - always visible', 'pl_manejo': 'inline label - always visible', 'co_gestor': 'inline label - always visible', 'quali_pol': 'inline label - always visible', 'ppgr': 'inline label - always visible', 'ha_total': 'inline label - always visible', 'ha_ato': 'inline label - always visible', 'esfera': 'inline label - always visible', 'uf': 'inline label - always visible', 'municipio': 'inline label - always visible', 'org_gestor': 'inline label - always visible', 'grupo': 'inline label - always visible', 'categoria': 'inline label - always visible', 'cat_iucn': 'inline label - always visible', 'amazonia': 'inline label - always visible', 'caatinga': 'inline label - always visible', 'cerrado': 'inline label - always visible', 'matlantica': 'inline label - always visible', 'pampa': 'inline label - visible with data', 'pantanal': 'inline label - always visible', 'marinho': 'inline label - always visible', 'situacao': 'inline label - always visible', 'limite': 'inline label - always visible', 'rbiosfera': 'inline label - always visible', 'NomeAbrev': 'inline label - always visible', });
lyr_TerrasIndgenas_7.set('fieldLabels', {'gid': 'inline label - always visible', 'terrai_cod': 'inline label - always visible', 'terrai_nom': 'inline label - always visible', 'etnia_nome': 'inline label - always visible', 'municipio_': 'inline label - always visible', 'uf_sigla': 'inline label - always visible', 'superficie': 'inline label - always visible', 'fase_ti': 'inline label - always visible', 'modalidade': 'inline label - always visible', 'reestudo_t': 'inline label - always visible', 'cr': 'inline label - always visible', 'faixa_fron': 'inline label - always visible', 'undadm_cod': 'inline label - always visible', 'undadm_nom': 'inline label - always visible', 'undadm_sig': 'inline label - always visible', 'dominio_un': 'inline label - always visible', 'data_atual': 'inline label - always visible', 'epsg': 'inline label - always visible', });
lyr_Rodovias_8.set('fieldLabels', {'geometriaa': 'inline label - always visible', 'tipovia': 'inline label - always visible', 'jurisdicao': 'inline label - always visible', 'administra': 'inline label - always visible', 'concession': 'inline label - always visible', 'revestimen': 'inline label - always visible', 'operaciona': 'inline label - always visible', 'situacaofi': 'inline label - always visible', 'canteirodi': 'inline label - always visible', 'nrpistas': 'inline label - always visible', 'nrfaixas': 'inline label - always visible', 'trafego': 'inline label - always visible', 'tipopavime': 'inline label - always visible', 'nome': 'inline label - always visible', });
lyr_Rodovias_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});