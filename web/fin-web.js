/* Finia Home - codigos de la web (antes y despues en fichas + probador de medidas). Antes estaban en Codigos externos de Tiendanube. 4-dic-2026 */
(function(){var s=document.createElement('style');s.textContent=".fin-ad{margin:8px 0 28px;font-family:'Instrument Sans',sans-serif}\n.fin-ad h3{font:700 20px/1.2 'Instrument Sans',sans-serif;color:#69693F;margin:0 0 4px}\n.fin-ad p.fin-ad-sub{color:#69693F;font-size:14px;margin:0 0 14px}\n.fin-ad-g{display:grid;grid-template-columns:1fr 1fr;gap:16px}\n.fin-ad-g.fin-1{grid-template-columns:1fr;max-width:420px}\n.fin-ad-t{font:700 15px/1.2 'Instrument Sans',sans-serif;color:#3F3D38;margin:0 0 8px}\n.fin-ba{position:relative;overflow:hidden;border-radius:14px;touch-action:pan-y;user-select:none;cursor:ew-resize;aspect-ratio:3/4;background:#eee}\n.fin-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}\n.fin-ba .fin-top{clip-path:inset(0 50% 0 0)}\n.fin-ba .fin-bar{position:absolute;top:0;bottom:0;left:50%;width:3px;background:#fff;transform:translateX(-1px)}\n.fin-ba .fin-bar span{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#69693F;color:#fff;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:18px;box-shadow:0 2px 8px rgba(0,0,0,.25)}\n.fin-ba .fin-lab{position:absolute;top:10px;padding:5px 10px;border-radius:99px;background:rgba(0,0,0,.55);color:#fff;font:700 12px/1 'Instrument Sans',sans-serif}\n.fin-ba .fin-l{left:10px}.fin-ba .fin-r{right:10px}\n@media (max-width:767px){.fin-ad-g{grid-template-columns:1fr}}";(document.head||document.documentElement).appendChild(s);})();
/* ANTES Y DESPUES EN FICHAS v6 */
(function(){
  if(location.pathname.indexOf('/productos/')!==0)return;
  var W='https://wigy.nyc3.cdn.digitaloceanspaces.com/images/widgets/store_5519_';
  var MENDOZA=[
    ['As&iacute; cambia tu espacio',W+'oEaNJMQHlRWgBmHAoGuC_1795697000.jpg',W+'sTxOiwogrmgPnsAji8rz_1795697001.jpg','Sin alfombra','Con alfombra'],
    ['Se lava y queda como nueva',W+'kFkuP1g0QvRkEhWadlSt_1795697039.jpg',W+'sTxOiwogrmgPnsAji8rz_1795697001.jpg','Antes de lavar','Despu&eacute;s de lavar']
  ];
  var S={'alfombra-telar-185x2001':['pmy0d9i5JKtWkBccUZTg_1795749116','ZEuqaGkCeeRyRYZJ8Thk_1795739997'],
'alfombra-salta-185x2302':['SAw3UrK7FWWuivphrCZC_1795749117','a6Qi7DnsQ5IFG15Xitki_1795740000'],
'alfombra-salta-185x2101':['4x0VOkfBt6fkq55yfcjm_1795749119','xKfPC69drf75cQk8gfgl_1795740002'],
'alfombra-salta-200x2002':['RpjdJRBcmRrjVIDRGKdh_1795749120','CxauYSksvUhZEGZDelhX_1795740005'],
'alfombra-salta-185x2005':['nYpdKVLQHh9zxmoIr4DR_1795749122','QkWfeC55L9wOONP0J7SU_1795740008'],
'alfombra-telar-185x2303':['2hV9qEOFp459GoUKZ97F_1795749124','FQM84Zyfi4pr5dGT4n52_1795740225'],
'alfombra-persa-grey':['5vguCvTcE8cNfMXvxi89_1795749126','PmdUDD7JQgU5vd6pwltz_1795740227'],
'alfombra-tanea':['Wo0HpKSSAaWRDHItOBMN_1795749128','pXDZxXl5BLgHaFyAorzP_1795740228'],
'alfombra-persa-negro-200x230':['pUtYrwXIrrcz34nJXdSH_1795749129','4VRJsQmONz9UBCHng5Qf_1795740230'],
'alfombra-persa-tostado-200x230':['nOKIH5LN5uklDCZ8HLPc_1795749131','5cVLNnLnAzV65pBSjm1K_1795740232'],
'alfombra-persa-habano-200x230':['zubCNm1nFlmIs0nmEraN_1795749133','052lybuPS7UwAsmzfU9j_1795740234'],
'alfombra-persa-gris-200x230':['vTWWAp5UHsMy0irhHmJF_1795749134','UWFsHZGID1uYjpVwhgKD_1795740236'],
'alfombra-chaco-natural-240x160':['aLn5dNsAOoRbO4DcvPfB_1795749136','27aVehpCQmoaLbVKvyeU_1795740238'],
'alfombra-chaco-gris-240x160':['0NXEqcGp2C5yhNqav2pO_1795749137','WAfWOJzgwFlqW7CAUV0o_1795740288'],
'alfombra-formosa-190x230':['zddPk3XZrMWQEjJ3srLG_1795749138','OlBex2ss34MpbBe0Y7o5_1795740289'],
'alfombra-tucuman-190x230':['KsxenqyPzUfazON08XXf_1795749139','az6yrRxYaZLe5jQaFSKv_1795740291'],
'alfombra-cata-120x180-marron':['v9MlaPFyfEFqUQ2uModV_1795749141','SPd6cPCE7i9khJbaamVv_1795740293'],
'alfombra-maite':['k5F8DqVeBxoV0yxsKhzR_1795749142','AxfbIM7hPimHCrhN9wSh_1795740294'],
'alfombra-chaco-tostado-240x200-a-pedido':['fk4Vj41UE4j2PcvwDEjB_1795749143','qQKzynoBnQGdXM6y8Wmk_1795740296'],
'alfombra-anbu-160x220':['SbHJGCOZkeKbOPTvBxZS_1795749144','4iP2IUBID4IWZI1qYp44_1795740297'],
'alfombra-persa-arena-200x290-2slny':['SMLM6A7fFtcPoyonbixk_1795749145','zvbiFli8fLxoX9X4mKMN_1795740299'],
'alfombra-salta-bicolor-a-pedido-ansag':['FOzXM5IBQpFcNUTR5fio_1795749212','cdSPRJMwExiE8ggQmrg2_1795740300'],
'alfombra-mendoza-260x70-a-pedido-3nrof':['oWFX2cE80rmIfSUffFF3_1795749214','GVc5WCgboOTIFXpXOkUY_1795740302'],
'alfombra-mendoza-pedido-kfkbu':['vGnqRruu7MA2bBFMBpHp_1795749216','yq04RGTjbzFzV1bN5PLq_1795740303'],
'alfombra-mendoza-pedido-copia-1dguf':['m3xlwhmXcmn0xUw06OSg_1795749218','TZdeQFTUyYlb60ONyN6P_1795740306'],
'alfombra-misiones-260x360-a-pedido-frjvk':['j7Qk6muy9rQsqz0oWMGL_1795749219','FPm7Dg2Hf9gQViAgv9g9_1795740363'],
'alfombra-mendoza-pasillo-a-pedido-1vyzt':['x02rbS67CiEuccaU12Us_1795749221','2anZRP11ZFOpEcvesPqW_1795740365'],
'alfombra-mendoza-pasillo-a-pedido-yuu71':['WQZHwXj5jJ7hrne4NVM6_1795749222','xQgdJRaRbI82Kab8ztub_1795740367'],
'alfombra-mendoza-200x250-154b4':['E441ykiId1S8VmjUqeBQ_1795749224','Y2qqDLxQg744sNP1ZD0z_1795740368'],
'alfombra-salta-200x250-1sbsw':['cXgCpW4Xgm8JDL86FKvD_1795749225','0WlnUStThYT8PvjxIG0L_1795740370'],
'alfombra-amara-white-7fggt':['8X45WMdjsixnYhio94qh_1795749227','qhAWyIZx8wrIUVthMrT7_1795740371'],
'alfombra-salta-200x250-copia-57i4e':['KgIAVy2vkwLGU3rVEaYe_1795749228','FwcJr4xIJmDW3DeZXbGD_1795740373'],
'alfombra-mendoza-pasillo-60x200-a-pedido-hfgm4':['bEmOk8Z5olDccoWpUw6E_1795749248','L5xMUlIoonE4A1hWuoBu_1795740374'],
'alfombra-persa-beige-200x250-a-pedido-1neq5':['K3lMiuD6b65VCEcOf9Vw_1795749249','I2i4XuPBZRN89kX1O7Ds_1795740376'],
'alfombra-salta-260x180-1yswu':['PeKvw3m7qlr7A3uqAw9w_1795749251','OyLQqCE6SwGDyTTK03NE_1795740377'],
'alfombra-mendoza-200x220-en-stock-zv7w8':['8NEwJ8CxK43Zu24AIN2a_1795749252','c112XSExhZoBfG9QrZh2_1795740379'],
'alfombra-salta-200x200-1oh4r':['bRL8UA1mkCXl6oaoJB8g_1795749254','pjZxs1Np7puFqDn7rAS5_1795740380'],
'alfombra-mendoza-pasillo-80x260-1m1nn':['8LSHO6ONh1AiiTcsDL1x_1795749255','EEd3e2w00AP3gLuGENuX_1795740382'],
'alfombra-mendoza-200x260-1y9zb':['lApomvEE1aA0wK3HTK5a_1795749256','vkK9wG0OV3e8pViONM8h_1795740401'],
'alfombra-mendoza-pasillo-a-pedido-ten57':['OIsu8naHLrn0KaosZsLS_1795749258','EMJwOiCSNesLjeAvR3Pz_1795740403'],
'alfombra-salta-pasillo-a-pedido-1v8g9':['LZ4WXNQvizCtiwz9EeIz_1795749259','QbCUaPGuRzmcWonAdduE_1795740404'],
'alfombra-mendoza-pasillo-a-pedido-11qd9':['F83IWjkvY2F5nXGrPHI0_1795749260','n2bVZrrvzf4UDyK1b9NZ_1795740406'],
'alfombra-mendoza-pasillo-a-pedido-nvv51':['iWTp1ZpJL6Portpbmeeh_1795749262','B6VUIvZBp95PN2ta4IR2_1795740407'],
'alfombra-mendoza-pasillo-a-pedido-51iwx':['AExPDM2Y9tFDwfvBYhZo_1795749263','kMo8in6N1aLynAu2wME1_1795740409'],
'alfombra-mendoza-pedido-c6j7v':['x8lULTWMPrpyjryZM1Vj_1795749282','OhCBgJW9uVq9PMBCdQFk_1795740410'],
'alfombra-mendoza-jaspeada-pedido-1y8i4':['JPET6FZeOTmSdkrDPwcN_1795749284','QKgZ3pUinbroqTbpx3OD_1795740412'],
'alfombra-mendoza-jaspeada-marron-a-pedido-fr8xq':['oFJiHdqeh6LnNMeKSKE0_1795749285','LWERdQ0pESaKaFWZTvFW_1795740413'],
'alfombra-mendoza-pedido-m9fz6':['gfBDrjjtiXTx69bs2DpH_1795749286','LCYKzwCQA8fCkMimCrNM_1795740415'],
'alfombra-mendoza-a-pedido-1fijc':['1rpg7GirzTBhPVugUjK5_1795749288','cYEzyrZQtWONNpSx9CDL_1795740416'],
'alfombra-salta-200x250-a-pedido-1f8xh':['nScP0CBWllwP3ryXyqfA_1795749289','JLtdDusTrrY2UspYst5C_1795740418'],
'alfombra-mendoza-pasillo-a-pedido-1o8jn':['tESvOvdIAGImt3ZxxVnv_1795749291','5JPJh4HbZj8fdNttWXEl_1795740419'],
'alfombra-salta-150x200-a-pedido-8edso':['pnNorAomSCHfHEJWSM0f_1795749292','HU9Hh7DlYQwax1yU3GAf_1795740459'],
'alfombra-naina-arena-y-blanco-omdxw':['khlQS2SvzMSDYhaQwwUS_1796254107','WsSHYGdDrJoxyZb6bpPm_1795751019'],
'alfombra-mira-tostado-y-negro-1d96u':['VUgt94EynysRgt9Bs5fF_1796254107','wFsNEJ2wU0Y5heJe0rbW_1795751021'],
'alfombra-tara-natural-rayas-negras-dqkde':['l0ykYI3yXYzTzzGYhS9s_1796254108','IGt1ObYIUzYShY2HQBY7_1795751024'],
'alfombra-kiran-tostado-rayas-negras-ht0t5':['CQbx2V6JVDzaq18JnE8S_1796254109','YBu5962RML6RUiuvFiqJ_1795751026'],
'alfombra-nitya-natural-y-gris-claro-1dot5':['TnWP2prlJa8Ug8SDfd74_1796254109','uNMH4Qf6sOJ3AvN0rHoN_1795751027'],
'alfombra-veda-tostado-y-negro-12r6w':['peGxFjK2b6BnCoKZScl8_1796254110','2X1bvJW2AinxLA9PWOsM_1795751030'],
'alfombra-kavya-negro-m5vbr':['iwvhoUaOfI13twNK6Uvx_1796255253','3FJeJGyC4gzeqtqkzJZn_1795751046'],
'alfombra-persa-rani-negro-y-gris-3ikkg':['4OqqsLylrByUPr8xUalP_1796254111','K1tREQ45gygTg5nNyXK5_1795751048'],
'alfombra-persa-devika-gris-y-rosa-viejo-e3eq2':['1OjD43CgJaj7PnCUDheD_1796254118','POw7U6OwTHMEg8XJ7fWH_1795751050'],
'alfombra-persa-leela-natural-y-rosa-viejo-1wjm7':['bpRyFIOTKaoKxVTvlQxG_1796254119','tSUotFCHTuU90utmRDXv_1795751052'],
'alfombra-persa-anaya-gris-verdoso-y-natural-abc1m':['mNtR8Y6TirjWQBaifn3R_1796254120','rcsv5gFtUOwJlyH7NNmU_1795751054'],
'alfombra-mendoza-pasillo-80x260-1o0va':['YpVb0c5z01Ud6B42kXgz_1795740478','ecrZHYwgyHpqefjLynwq_1795740477']};
  var SN={'alfombra-persa-anaya-gris-verdoso-y-natural-abc1m':'5b8ilRTBHnPgbx60L7vN_1795751055',
'alfombra-persa-leela-natural-y-rosa-viejo-1wjm7':'GuOuOZG9CmaVaKIDLrf2_1795751053',
'alfombra-persa-devika-gris-y-rosa-viejo-e3eq2':'vmkkvIeroBUl8Jcz2vyi_1795751051',
'alfombra-persa-rani-negro-y-gris-3ikkg':'pIlU6YbeMBUI8ggUNOZk_1795751048',
'alfombra-kavya-negro-m5vbr':'vDBvNnC5Jmt8owpz1SP1_1795751046',
'alfombra-telar-185x2303':'9zb5Xk2HzIEHexDbTlBT_1795749123',
'alfombra-mendoza-260x70-a-pedido-3nrof':'lGehcURrmVEoYfzLNxT8_1795749213',
'alfombra-mendoza-pedido-kfkbu':'Td7hHtPtQJpIDAQZvnaT_1795749215',
'alfombra-mendoza-pedido-copia-1dguf':'xj2uk5KyCBgv4UKUK6Ay_1795749217',
'alfombra-mendoza-pasillo-a-pedido-1vyzt':'x0fm8v1elmWnB2DJyzgP_1795749220',
'alfombra-mendoza-pasillo-a-pedido-yuu71':'pFzpuayvuyETJ01TUcL4_1795749221',
'alfombra-mendoza-200x250-154b4':'vskwllZ68ie5kIXUnCOc_1795749223',
'alfombra-salta-200x250-1sbsw':'KQw9u7CxCiLPPM6RTWXl_1795749225',
'alfombra-salta-200x250-copia-57i4e':'uOYQpm3TwGqMasECArk6_1795749228',
'alfombra-mendoza-pasillo-60x200-a-pedido-hfgm4':'jLdWH0iCt4PLeXdmhBjs_1795749247',
'alfombra-salta-260x180-1yswu':'nWdGHc1BrMTBGjEepu4Q_1795749250',
'alfombra-mendoza-200x220-en-stock-zv7w8':'aF5gsRVwaxbo71qiY45S_1795749252',
'alfombra-mendoza-200x260-1y9zb':'VWZRZ4mjJqeoQbUYDfYB_1795749255',
'alfombra-mendoza-pasillo-a-pedido-ten57':'HYqHlMIArP0EZO5MfnwU_1795749257',
'alfombra-mendoza-pasillo-a-pedido-11qd9':'AeLdiXbGJDmsXAkOlkt4_1795749259',
'alfombra-mendoza-pasillo-a-pedido-nvv51':'Va1CaFy1h9fBNEHNa4zH_1795749261',
'alfombra-mendoza-pasillo-a-pedido-51iwx':'U0v8WPstpOyhpvteSWX9_1795749262',
'alfombra-mendoza-pedido-c6j7v':'a87d7AnaWLi4xNR4abh3_1795749281',
'alfombra-mendoza-jaspeada-pedido-1y8i4':'tp1gKLWyqVqpz5HQu90e_1795749283',
'alfombra-mendoza-jaspeada-marron-a-pedido-fr8xq':'ZoE72ZPF9EzZIczZ7EXH_1795749284',
'alfombra-mendoza-a-pedido-1fijc':'Np1tuJT5At96Y4aNWM4N_1795749287',
'alfombra-mendoza-pasillo-a-pedido-1o8jn':'zWDTyFTdlwC3QIBJ5aIy_1795749290',
'alfombra-salta-150x200-a-pedido-8edso':'Bn5cvsfzeTwoSj3bdtpY_1795749291',
'alfombra-naina-arena-y-blanco-omdxw':'9SQzG29DehIEal9w4uVk_1795751020',
'alfombra-mira-tostado-y-negro-1d96u':'rSxFPgbhdDPg0poq2InF_1795751022',
'alfombra-tara-natural-rayas-negras-dqkde':'ymJ47BmBhLRoVPkViO6C_1795749294',
'alfombra-kiran-tostado-rayas-negras-ht0t5':'6xQMq7Jwubh6aWq64LKw_1795749295',
'alfombra-nitya-natural-y-gris-claro-1dot5':'5mlIgfA9we648LdW41n5_1795751028',
'alfombra-veda-tostado-y-negro-12r6w':'0al7Xc3Q04RbrkZqySoV_1795751030',
'alfombra-mendoza-pasillo-80x260-1m1nn':'Va1CaFy1h9fBNEHNa4zH_1795749261'};
  var C={'alfombra-persa-ishani-tostado-1rf45':['OxUO7dSUs1jPmwnSKSva_1796255069','ZWp0QYzErqvPQ9G56hOG_1796255070'],
'alfombra-salta-peinecillo-blanco-y-negro-260x300-a-pedido-jozjy':['WHoDrBln6PJ1edTCgNVS_1795932908','8kGTROt56hLdb2UxlNIa_1795932907'],
'alfombra-chaco-natural-150x180-a-pedido-1yxg7':['eiwvJ7up2tTchLaEFc9T_1795932910','4yuFXD4AEjemRtAMalNt_1795932909'],
'alfombra-maca-natural-200x240-a-pedido-emhvz':['QKPdOvjKOPNDZEwaijuV_1795932912','YGTnIAofoh4iqqbz8CLC_1795932911'],
'alfombra-salta-200x250-a-pedido-1f8xh':['Zfl290jCSpIEEpFFUoud_1795932914','WkL9gBjOA8yh2JMSmm25_1795932913'],
'alfombra-salta-200x200-1oh4r':['Zfl290jCSpIEEpFFUoud_1795932914','WkL9gBjOA8yh2JMSmm25_1795932913'],
'alfombra-lino-yute-pasillo-black-70x220-a-pedido-nrvjy':['HvlGOYZeCxhShfqdHGZg_1795932916','n6X6GBG0OuKDOqIsi7Zk_1795932915'],
'alfombra-pasillo-lino-de-sisal-gris-negro-y-natural-140x380-a-pedido-weqbz':['JX83zwzia2OQhpv2ANbI_1795932918','a3d5n2vcKNyVl3w717Ih_1795932917'],
'alfombra-lino-pasillo-a-pedido-mf1wu':['h2LKliuafjJrlWSmPOzC_1795932919','EVR753rvhy5DdCp9dbrT_1795932919'],
'alfombra-lino-bordo-pasillo-a-pedido-9928e':['6MMNq72ltiXvdcN06vX7_1795932921','ZtIyw8DD2K8nZfnp2o7v_1795932921'],
'alfombra-mendoza-pedido-m9fz6':['25UlZKQOIRf2eY4culTC_1795932923','KHMSiUDgldj7EchXgGYK_1795932922'],
'alfombra-salta-pasillo-a-pedido-1v8g9':['uhNzy7bb4hW3gHI9NMiB_1795932924','zk2zgYcoBd7tzYa0TnIL_1795932923'],
'alfombra-lino-pasillo-grey-80x300-a-pedido-1y967':['x0ba3PHupMjk9M2XtC8s_1795932925','S7LH7nsmsoINMnqU5eqh_1795932925'],
'alfombra-lino-green-pasillo-a-pedido-copia-1xg23':['SUTP5H9WCfXvqYEGgA6S_1795932926','ZJ78r2M2GaOTawqMgLj7_1795932926'],
'alfombra-lino-sisal-botella-pasillo-a-pedido-1so0p':['d6tajhyr7wXUFTIuw3uN_1795932928','iUevuVxWWX9NFxoVECqz_1795932927'],
'alfombra-lino-sisal-negro-pasillo-a-pedido-1x7gd':['J3FeHD9wqTtJV2e2xLht_1795933075','ULT9IXRvJqW5Ac4nH428_1795933074'],
'alfombra-lino-redonda-black-a-pedido-zazem':['Vg1HUXjRX2vk7z3TiVp3_1795933077','65DQM8uvdZERFO8W0joI_1795933076'],
'alfombra-lino-pasillo-sisal-marron-a-pedido-17nam':['Aptfxf6sFd0uY754JZmL_1795933078','tHfQxudWOuH1iJmW0Rdp_1795933077'],
'alfombra-lino-pasillo-lima-90x290-1kzfr':['pvTdsDD3WA5hIlY0T2i2_1795933079','4lCdEjZglosLbCQk7PbB_1795933079'],
'alfombra-persa-beige-200x250-a-pedido-1neq5':['SMrbLzvv7vVKTwRWIzKU_1795933081','MIeYHd0CTHKLiYlUjBN3_1795933080'],
'alfombra-lino-yute-pasillo-blue-a-pedido-1ykww':['nWjfz8C3wfd0vaAMOOlP_1795933082','7dVpP9zL3Uk4tHJE9vRp_1795933082'],
'alfombra-lino-sisal-pasillo-grey-a-pedido-m4kyk':['hE7OG1C4UQZZGN8t0BLU_1795933084','HbksAv0nyXBIE3QRbXbm_1795933083'],
'alfombra-lino-sisal-gris-pasillo-a-pedido-14xmh':['D6oE1vPgUfpaMCwbFUvk_1795933085','5P7e9PiJpXY8iYKZyCYs_1795933085'],
'alfombra-lino-sisal-pasillo-a-pedido-copia-3d9gt':['ySJ3F2QeyE6KcrhaFgGU_1795933087','bRlmHwCy7R0pFWJDFVak_1795933086'],
'alfombra-lino-yute-verde-ingles-a-pedido-1ixfd':['BWyL5v8XUGIFXB7bnDet_1795933089','EQ2XPwOfOkah6bF071Jn_1795933088'],
'alfombra-malva-250x300-3i41s':['c9WTD5cay6YFOEPiAJf9_1795933090','rbI95FPayaydMXXeDv0C_1795933089'],
'alfombra-lino-oliva-300x400-kwf87':['OXhqDtO2cahpKWLWtqrz_1795933091','L9jN8PBFbrMA0MJJQ9ta_1795933091'],
'alfombra-amara-white-7fggt':['uuKGOWHH4KOqGq35jghK_1795933093','gSzDVRfwvy1UAPoli0ZG_1795933092'],
'alfombra-misiones-260x360-a-pedido-frjvk':['s7qXWBgvLgD63O7uDJA4_1795933129','5eRkhgHIdNt43yDmm4ls_1795933128'],
'alfombra-lino-yute-lineas-green-nr7z2':['MErqZ9fQmrCUcD23ni0Q_1795933131','5gIJymIqgUb6xahX2aV5_1795933130'],
'alfombra-lino-yute-lineas-brown-a-pedido-79j8t':['ZwY1ufcQt8Efc9bJaz2v_1795933132','XR7X7mgkUTCRcJC1oUiO_1795933132'],
'alfombra-salta-bicolor-a-pedido-ansag':['G3G6ohgLyAN1PzDQ6vh8_1795933134','ES7TOeKoxShr4yr9ZR3L_1795933133'],
'alfombra-maca-lisa-marron-a-pedido-8lsi4':['cm94h4LNwPrOlMNrt9T3_1795933135','bSiIkCh4n94hJgT6t3Ck_1795933134'],
'alfombra-persa-arena-200x290-2slny':['iBSY8I1IQ9lv8VWXvfsL_1795933137','dJSET9sDxwuJ7ja3dbB3_1795933136'],
'alfombra-lino-yute-lineas-color-a-pedido-73qhf':['DfqWkjRO3UgnhP0QLrzz_1795933138','AIPxuxhwuK8euaa5FJDO_1795933138'],
'alfombra-almendra-sisal-color-yute-a-pedido-rhn41':['IRiArTE84mZjxqPC3UPu_1795933140','VHEzGTkqmAPOM3TVQZi9_1795933139'],
'alfombra-lino-rayas-yute-y-sisal-a-pedido-ulm3a':['k7RjDB4pjpVRV5BrcQMj_1795933141','5B5Yi2p3X4DNLyDNxPyG_1795933140'],
'alfombra-malva-170x170-59lgh':['mtpgLYlnUx5huLf7512E_1795933142','LRCIErKmt3IDTKFheFi7_1795933142'],
'alfombra-lino-yute-natural-160-diametro-a-pedido':['CJtCMYgxPRp0g4x0uziC_1795933144','ZbVD47XewfWv1GbIQBYf_1795933143'],
'alfombra-anbu-160x220':['JVaCFVsbPZlPhgUnZsOC_1795933145','r5WgQNIRmbIVaMr7nfXl_1795933144'],
'alfombra-chaco-tostado-240x200-a-pedido':['Y7irHa5GijzebMxcfihD_1795933146','lcLWElnX8wWV9pSnxKfY_1795933146'],
'alfombra-maca-rayada-a-pedido':['nHDY4zqnTn5YTqUCccyz_1795933148','xRVOXmAtwRce52DghkQh_1795933147'],
'alfombra-maca-lisa-a-pedido':['Q4u03nSpu7WavHblSbiK_1795933150','Ef9a4VGD4QONklPDuFuU_1795933149'],
'alfombra-cata-120x180-marron':['huUOo5YtoAvRX0rFr8h8_1795933151','miMFKCbpU8ls3ssN6Avc_1795933151'],
'alfombra-malva-a-pedido':['7omToaPB5OIvNNKThCBX_1795933153','8xYqi1fYF9dWEK70Z1N9_1795933152'],
'alfombra-mora-vison-a-pedido':['41XrEDMJf600wxCMtm2t_1795933154','ZzfZDNsxiw8yvDsp669x_1795933154'],
'alfombra-salvia-yute-natural-y-negro-a-pedido':['FeM2ZW6iof7OXYkdIw7m_1795933156','TnDlhjv9jW3X6bDlMwpB_1795933155'],
'alfombra-lino-yute-negra-a-pedido-qtbc6':['Mo5qnaHOVrRRWISieBKg_1795933157','dtIxketXqostGGDlB6Pd_1795933157'],
'alfombra-lino-yute-natural-y-negro-a-pedido':['vadZkLCuuOyMIV1tmmS2_1795933159','zHOqWm24b0HsniLPLA8g_1795933158'],
'alfombra-almendra-sisal-y-yute-a-pedido':['5E6q2TsNyC1wGgAu71D5_1795933160','5w3X6qkEPrODVeZwBy07_1795933160'],
'alfombra-almendra-yute-negro-a-pedido':['6HO4KPkwnIyhEaP13Vvk_1795933162','qiOCwK9lwJxVU68lUZVK_1795933161'],
'alfombra-almendra-yute-natural-a-pedido':['d70Da7OCrHQokwegObfZ_1795933164','uqOkBlsW7NgGniSfJwZO_1795933163'],
'alfombra-tucuman-190x230':['ZlXhEVrO0Z4DvhFcMq7Y_1795933165','jCU1z09HyBddofsMXa2r_1795933165'],
'alfombra-formosa-190x230':['ATZMPd5qE0pOhFWWFTbO_1795933167','Y1BUSbjc3nYTqGjMWRbQ_1795933166'],
'alfombra-chaco-gris-240x160':['eEyTK0Cb3TD9FzBnT7iD_1795933190','lA5NABg7gLEFOCJkCH00_1795933189'],
'alfombra-chaco-natural-240x160':['5rSUc2YE1F8Mp9AMcnW9_1795933192','1ReiLZst7RdKVjJuumtf_1795933191'],
'alfombra-persa-gris-200x230':['kQkPi3Jbwre5MvoHviNg_1795933193','9Pbw7zmfu2CHCRiaytyK_1795933192'],
'alfombra-persa-habano-200x230':['2MaZveltL1pNxrHaXWiK_1795933195','oK0x6Lkhp0LDtuSk11Ca_1795933194'],
'alfombra-persa-tostado-200x230':['C1w05XCdFPCziaRJFKwZ_1795933196','ATknjyZd5eN9QCXMAhHi_1795933196'],
'alfombra-monte-185x215':['v0M35BaZbWLuOKIvl38J_1795933198','dQ8IqSyePvsgiKY0Y9n3_1795933197'],
'alfombra-persa-negro-200x230':['ACwMbYlAdqNskJy8PHqX_1795933200','gNmOzXiI0xQDqsrFsrsE_1795933199'],
'alfombra-mora-160x230-vison':['Q3n1FDCwCkF17lTwIQRY_1795933202','mIIqwgZ67LZKG0V1LnxV_1795933201'],
'alfombra-malva-160x230':['0M5kx5BakxH32w2EPX3A_1795933204','7H3KuwxOWAtl29fnYl89_1795933203'],
'alfombra-tanea':['VBDrKJoZZJqP38u5dbWA_1795933205','YAE98MqjTnRNZY0h64Rr_1795933204'],
'alfombra-persa-grey':['3WyI0ikTrvnjuKXdmA7R_1795933207','4zUOTAf2NCmuEpJ5eeef_1795933206'],
'alfombra-salta-185x2005':['wDbP15lE3brslGV7Q8JF_1795933209','vKgUEUxuaSOPznu2JGEs_1795933208'],
'alfombra-salta-200x2002':['FuSV0EzJ9mIWWDsLjTNs_1795933210','u9Habl4plHgjEnEcVeUB_1795933209'],
'alfombra-salta-185x2101':['1qipKVonSkzMAIFOallT_1795933212','v3elUs7xXl7MgqliRE2p_1795933211'],
'alfombra-salta-185x2302':['EWw2E5RaY7YrE2VjFU9B_1795933213','LpSyuBw5ntCx0w48PwhT_1795933213'],
'alfombra-telar-185x2001':['YOCXzkSxxjVqlpFcg10z_1795933215','8ZV9d1ID7v3KFL8fiBw8_1795933214'],
'alfombra-delhi-50x80':['ergZ6X7xWQO26QUOghCe_1795933216','6lCypr7yylyxucnmiwLv_1795933215']};
  var AD={'alfombra-mendoza-pedido-lc77b':MENDOZA};
  var h=location.pathname.split('/')[2];var L=AD[h];
  if(!L&&(S[h]||C[h])){L=[];if(C[h])L.push(['As&iacute; cambia tu espacio',W+C[h][0]+'.jpg',W+C[h][1]+'.jpg','Sin alfombra','Con alfombra']);else if(SN[h])L.push(['As&iacute; cambia tu espacio',W+SN[h]+'.jpg',W+S[h][1]+'.jpg','Sin alfombra','Con alfombra']);if(S[h])L.push(['Se lava y queda como nueva',W+S[h][0]+'.jpg',W+S[h][1]+'.jpg','Antes de lavar','Despu&eacute;s de lavar'])}
  if(!L)return;
  function go(){
    if(document.querySelector('.fin-ad'))return true;
    var u=document.querySelector('.user-content');if(!u)return false;
    var d=document.createElement('div');d.className='fin-ad';
    var s='<h3>Mir&aacute; la diferencia</h3><p class="fin-ad-sub">Desliz&aacute; la barra para comparar.</p><div class="fin-ad-g'+(L.length==1?' fin-1':'')+'">';
    L.forEach(function(x){s+='<div><p class="fin-ad-t">'+x[0]+'</p><div class="fin-ba"><img src="'+x[2]+'" alt="'+x[4]+'" loading="lazy"><img class="fin-top" src="'+x[1]+'" alt="'+x[3]+'" loading="lazy"><span class="fin-lab fin-l">'+x[3]+'</span><span class="fin-lab fin-r">'+x[4]+'</span><div class="fin-bar"><span>&#8644;</span></div></div></div>'});
    d.innerHTML=s+'</div>';
    var tt=u.previousElementSibling;var ref=(tt&&/font-weight-bold/.test(tt.className))?tt:u;ref.parentNode.insertBefore(d,ref);
    d.querySelectorAll('.fin-ba').forEach(function(b){
      var top=b.querySelector('.fin-top'),bar=b.querySelector('.fin-bar'),on=false;
      function set(x){var r=b.getBoundingClientRect(),p=Math.max(0,Math.min(100,(x-r.left)/r.width*100));top.style.clipPath='inset(0 '+(100-p)+'% 0 0)';bar.style.left=p+'%'}
      b.addEventListener('pointerdown',function(e){on=true;try{b.setPointerCapture(e.pointerId)}catch(_){}set(e.clientX)});
      b.addEventListener('pointermove',function(e){if(on)set(e.clientX)});
      b.addEventListener('pointerup',function(){on=false});b.addEventListener('pointercancel',function(){on=false});
    });
    return true;
  }
  var n=0,t=setInterval(function(){if(go()||++n>60)clearInterval(t)},500);
})();
/* PROBADOR DE MEDIDAS v3 */

(function(){
try{


var VER="d1b5d8918cf4fa4fb5cdaef3c9932ccb62ae26a0", SHA="KCHsPo5e3sRGLqOE6jpNJgIhXU0fFzimfzgT3UK/oTg=";
var URLS=["https://cdn.jsdelivr.net/gh/finiahome/finia-simulador@"+VER+"/probador.html","https://raw.githubusercontent.com/finiahome/finia-simulador/"+VER+"/probador.html"];
var WA="https://wa.me/message/4SBI3YFJH2UGM1", OL="#69693F", CA="#3F3D38";
function norm(t){return String(t||"").toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function pname(){ return ((document.querySelector("h1")||{}).textContent||"").trim(); }
function cfgProducto(){
  var name=norm(pname()); if(!name) return null;
  if(/REDONDA|MANTA/.test(name)) return null;
  var desc=norm(((document.querySelector(".user-content")||{}).textContent||"").slice(0,600));
  var crumbs=norm(((document.querySelector(".breadcrumbs, .breadcrumb")||{}).textContent||""));
  var linea = (/PREVENTA/.test(desc)||/PREVENTA/.test(crumbs)) ? "sint" : /PERSA/.test(name) ? "persa" : /LINO|ALMENDRA|MACA|MALVA|MORA|YUTE|SISAL/.test(name) ? "yute" : /MENDOZA|SALTA|JUJUY|CHACO|FORMOSA|TUCUMAN|MISIONES|LANA/.test(name) ? "lana" : "yute";
  var sz=[], seen={};
  (window.LS&&LS.variants||[]).forEach(function(v){
    var m=String(v.option0||"").match(/(\d+)\s*[xX]\s*(\d+)/); if(!m||seen[v.option0]) return; seen[v.option0]=1;
    sz.push([+m[1],+m[2],+v.price_number||0,v.option0]);
  });
  if(!sz.length){ var m2=name.match(/(\d{2,3})\s*X\s*(\d{2,3})/); var v0=(window.LS&&LS.variants||[])[0];
    if(m2&&v0) sz.push([+m2[1],+m2[2],+v0.price_number||0,"unica"]); }
  if(!sz.length) return null;
  var pas=/PASILLO/.test(name) || sz.every(function(s){return Math.min(s[0],s[1])<=100;});
  var nom=pname().replace(/^ALFOMBRA\s+/i,"").replace(/\s+A PEDIDO$/i,"").toLowerCase().replace(/(^|\s)\S/g,function(c){return c.toUpperCase();}).replace(/ De /g," de ").replace(/ Y /g," y ");
  var hh=(location.pathname.split("/productos/")[1]||"").split("/")[0];
  return {h:hh, linea:linea, medida:/A PEDIDO/.test(name), nombre:"Alfombra "+nom, sizes:pas?[]:sz, pas:pas?sz:[], q:"ambiente="+(pas?"pasillo":"living")+"&linea="+linea};
}
var css=".fsim-card{border:1.5px solid "+OL+";border-radius:16px;background:#F5F2EB;padding:18px 20px;margin:26px 0 10px;font-family:'Instrument Sans',inherit;color:#4A4848}"+
".fsim-row{display:flex;align-items:center;gap:18px}.fsim-ill{flex:0 0 112px}.fsim-ill svg{width:112px;height:auto;display:block}"+
".fsim-card h3{margin:0 0 4px;font-size:22px;font-weight:700;color:#4A4848;line-height:1.15}.fsim-card p{margin:0 0 12px;font-size:15px;color:"+OL+";line-height:1.35}"+
".fsim-open,.fsim-wa{display:inline-flex;align-items:center;gap:6px;background:"+OL+";color:#fff!important;border:0;border-radius:8px;padding:12px 22px;font-size:16px;font-weight:500;cursor:pointer;font-family:inherit;text-decoration:none}"+
".fsim-open:hover,.fsim-wa:hover{background:"+CA+"}.fsim-open[disabled]{opacity:.7;cursor:wait}.fsim-frame{width:100%;border:0;display:block;margin-top:14px;min-height:400px;background:#fff;border-radius:12px}"+
".fsim-tag{display:inline-block;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;border-radius:999px;padding:4px 12px;margin:0 0 8px;line-height:1.2}"+
".fsim-card .fsim-tag{background:"+OL+";color:#F5F2EB}"+
".fsim-gwrap{text-align:center}.fsim-gwrap .fsim-tag{background:#F5F2EB;color:"+OL+";margin:0 auto 8px}"+
".fsim-gsub{color:#fff!important;font-size:16px!important;font-weight:400!important;text-align:center;margin:6px 0 0!important;line-height:1.35}"+
".fsim-top{margin:16px 0 0}.fsim-top a{color:"+OL+";font-weight:700;text-decoration:underline}.fsim-top .fsim-q{font-size:22px}.fsim-use{display:block;margin-top:4px;font-size:16px;font-weight:600;color:inherit;text-decoration:underline}"+
"@media(max-width:600px){.fsim-card{padding:16px 14px}.fsim-ill{flex-basis:84px}.fsim-ill svg{width:84px}.fsim-card h3{font-size:19px}.fsim-open,.fsim-wa{width:100%;justify-content:center}.fsim-row{align-items:flex-start}}";
var ill='<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="1" y="1" width="118" height="98" rx="8" fill="#fff" stroke="#DCDCC8"/><rect x="18" y="30" width="84" height="58" fill="#CDB08A" stroke="#A88B63" stroke-width="1.5"/><rect x="24" y="10" width="72" height="16" rx="4" fill="'+CA+'"/><rect x="44" y="48" width="32" height="20" rx="3" fill="#fff" stroke="'+CA+'" stroke-width="1.5"/></svg>';
var C=null, frame=null, html=null;
function placeAfter(){
  var g=[].filter.call(document.querySelectorAll("p.nube-text"),function(p){return /poner (mi|la) alfombra/i.test(p.textContent);})[0];
  if(g && !document.querySelector(".fsim-gsub")){ try{ var tg=document.createElement("div"); tg.className="fsim-gwrap"; tg.innerHTML='<span class="fsim-tag">Gu\u00eda</span>'; g.parentNode.insertBefore(tg,g); var sb=document.createElement("p"); sb.className="fsim-gsub"; sb.textContent="Mir\u00e1 c\u00f3mo va en cada ambiente."; g.parentNode.insertBefore(sb,g.nextSibling); }catch(e){} }
  if(g){ var blk=g; for(var i=0;i<7&&blk.parentElement;i++) blk=blk.parentElement; return blk; }
  return null;
}
function build(force){
  if(document.getElementById("fsim")) return true;
  if(!window.LS||!LS.variants) return false;
  C=C||cfgProducto(); if(!C) return "no";
  var blk=placeAfter();
  if(!blk && force){ var u=document.querySelector(".user-content"); blk=u; }
  if(!blk) return false;
  ensureCss();
  var card=document.createElement("div"); card.id="fsim"; card.className="fsim-card";
  card.innerHTML='<div class="fsim-row"><div class="fsim-ill">'+ill+'</div><div><span class="fsim-tag">Probador de medidas</span><h3>\u00bfCu\u00e1l va en mi espacio?</h3><p>Pon\u00e9 cu\u00e1nto miden tus muebles y mir\u00e1 cu\u00e1l te queda mejor.</p><button type="button" class="fsim-open">Probala en tu espacio \u25b8</button></div></div>';
  blk.parentNode.insertBefore(card, blk.nextSibling);
  card.querySelector(".fsim-open").addEventListener("click",function(){ openSim(card); });
  return true;
}
function goCard(c){ var off=0; try{ var hs=document.querySelectorAll("header,.js-head-main,.head-main"); for(var i=0;i<hs.length;i++){ var st=getComputedStyle(hs[i]).position; if(st==="fixed"||st==="sticky"){ off=Math.max(off,hs[i].getBoundingClientRect().bottom); } } }catch(e){} if(!off) off=170; window.scrollTo({top:c.getBoundingClientRect().top+window.pageYOffset-off-12,behavior:"smooth"}); }
var cssOn=false; function ensureCss(){ if(cssOn) return; cssOn=true; var st=document.createElement("style"); st.textContent=css; document.head.appendChild(st); }
function topLink(){
  if(document.querySelector(".fsim-top")) return true;
  if(!window.LS||!LS.variants) return false;
  C=C||cfgProducto(); if(!C) return "no";
  ensureCss();
  var t=document.querySelector("p.fin-medir-top"); if(!t) return false;
  var p=document.createElement("p"); p.className="fsim-top";
  p.innerHTML='<a class="fsim-q" href="#fsim">\ud83d\udccf \u00bfQu\u00e9 medida va en mi espacio?<span class="fsim-use">Us\u00e1 el probador de medidas.</span></a>';
  try{ var ta=t.querySelector("a")||t, fs=getComputedStyle(ta).fontSize; if(fs) p.querySelector(".fsim-q").style.fontSize=fs; }catch(e){}
  t.parentNode.insertBefore(p, t.nextSibling);
  [].forEach.call(p.querySelectorAll("a"),function(a){ a.addEventListener("click",function(e){ var c=document.getElementById("fsim"); if(!c && build(true)===true) c=document.getElementById("fsim"); if(!c) return; e.preventDefault(); openSim(c); goCard(c); setTimeout(function(){ goCard(c); },900); }); });
  return true;
}
function sha256(t){ return crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)).then(function(b){ var s="",a=new Uint8Array(b); for(var i=0;i<a.length;i++) s+=String.fromCharCode(a[i]); return btoa(s); }); }
function fetchOne(u){
  var ctl=window.AbortController?new AbortController():null, to=setTimeout(function(){ if(ctl) ctl.abort(); },7000);
  return fetch(u,{signal:ctl?ctl.signal:undefined}).then(function(r){ clearTimeout(to); if(!r.ok) throw 0; return r.text(); })
    .then(function(t){ return sha256(t).then(function(h){ if(h!==SHA) throw 0; return t; }); });
}
function load(i){ i=i||0; if(html) return Promise.resolve(html); if(i>=URLS.length) return Promise.reject(0);
  return fetchOne(URLS[i]).then(function(t){ html=t; return t; },function(){ return load(i+1); }); }
function fail(card){
  var b=card.querySelector(".fsim-open"); if(b) b.style.display="none";
  var d=document.createElement("div"); d.innerHTML='<p style="margin:12px 0">Escribinos por WhatsApp y te ayudamos con la medida.</p><a class="fsim-wa" href="'+WA+'" target="_blank" rel="noopener">Asesoramiento por WhatsApp</a>';
  card.appendChild(d);
}
function openSim(card){
  if(frame) return;
  var btn=card.querySelector(".fsim-open"); if(btn){ btn.disabled=true; btn.textContent="Cargando\u2026"; }
  load().then(function(t){
    if(frame) return;
    frame=document.createElement("iframe"); frame.className="fsim-frame"; frame.title="Simulador de medidas";
    frame.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox allow-modals");
    frame.srcdoc=t.replace("<script>","<script>window.FSIM="+JSON.stringify(C).replace(/</g,"\\u003c")+";<\/script><script>");
    if(btn) btn.style.display="none";
    card.appendChild(frame);
  },function(){ if(btn) btn.disabled=false; fail(card); });
}
window.addEventListener("message",function(e){
  if(!frame||e.source!==frame.contentWindow||!e.data||!e.data.fsim) return;
  if(e.data.fsim==="h"){ var h=+e.data.h; if(h>0&&h<20000) frame.style.height=(h+4)+"px"; }
  if(e.data.fsim==="elegir"&&typeof e.data.opt==="string"){
    var f=document.querySelector("form.js-product-form"), opt=e.data.opt.replace(/[^0-9xX]/g,"");
    if(e.data.opt!=="unica"&&opt){ var b=f&&f.querySelector('.js-insta-variant[data-option="'+opt+'"]');
      if(b) b.click(); else { var s=f&&f.querySelector("select.js-variation-option"); if(s){ s.value=opt; s.dispatchEvent(new Event("change",{bubbles:true})); } } }
    var tgt=document.querySelector("#price_display")||f; if(tgt) tgt.scrollIntoView({behavior:"smooth",block:"center"});
  }
});

var GIF="https://cdn.jsdelivr.net/gh/finiahome/finia-simulador@00df34d2c35dd2563a87f53993fda70a87a5ba54/banner/";
function homeBanner(){
  var sec=document.querySelector('section[data-store="home-banner-categories"]');
  if(!sec) return false; if(document.getElementById("fpv-ban")) return true;
  var st=document.createElement("style");
  st.textContent="#fpv-ban{display:block;max-width:1580px;margin:18px auto 6px;padding:0 15px}#fpv-ban img{display:block;width:100%;height:auto;border-radius:10px}";
  document.head.appendChild(st);
  var a=document.createElement("a"); a.id="fpv-ban"; a.href="/probador-virtual/"; a.setAttribute("aria-label","Probador de medidas: que medida de alfombra va en tu espacio");
  a.innerHTML='<picture><source media="(max-width:640px)" srcset="'+GIF+'celular.gif"><img src="'+GIF+'compu.gif" alt="Probador de medidas: \u00bfqu\u00e9 medida va en tu espacio?" width="1580" height="180" loading="lazy"></picture>';
  sec.parentNode.insertBefore(a,sec);
  return true;
}
if(location.pathname==="/"||location.pathname===""){ var nb=0;(function lb(){ if(!homeBanner()&&++nb<80) setTimeout(lb,150); })(); return; }
if(/^\/probador-virtual\/?$/.test(location.pathname)){
  var ng=0;(function lg(){
    var host=document.querySelector(".user-content")||document.querySelector("main .container, .page-content, main");
    if(!host){ if(++ng<80) setTimeout(lg,150); return; }
    if(document.getElementById("fpv-gen")) return;
    var box=document.createElement("div"); box.id="fpv-gen"; box.style.cssText="min-height:500px;margin:10px 0 30px";
    host.appendChild(box);
    load().then(function(t){
      frame=document.createElement("iframe"); frame.title="Probador de medidas"; frame.style.cssText="width:100%;border:0;display:block;min-height:900px;background:#fff";
      frame.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox allow-modals");
      frame.srcdoc=t.replace("<script>","<script>window.FGQ="+JSON.stringify(location.search).replace(/</g,"\\u003c")+";<\/script><script>");
      box.appendChild(frame);
    },function(){ box.innerHTML='<p style="margin:12px 0">Escribinos por WhatsApp y te ayudamos con la medida.</p><a class="fsim-wa" href="'+WA+'" target="_blank" rel="noopener">Asesoramiento por WhatsApp</a>'; ensureCss(); });
  })();
  return;
}
if(!/\/productos\//.test(location.pathname)) return;
var n=0;(function loop(){ var b=topLink(); if(b==="no") return; var a=build(n>=40); if(a==="no") return; if((a!==true||b!==true)&&++n<150) setTimeout(loop,n<50?100:250); })();
}catch(err){}
})();


/* ===== 22-dic-2026: PREGUNTAS FRECUENTES EN FICHA + CIRCULOS DE CATEGORIAS EN HOME + BUSQUEDA PASILLO -> CATEGORIA PASILLOS (reuniones Manu) ===== */
(function(){
  var P=location.pathname, OL='#69693F';
  /* 1) Busqueda con "pasillo" -> categoria PASILLOS (los anuncios que caian en una busqueda mezclada) */
  try{
    if(/^\/search\/?$/.test(P)){
      var sp=new URLSearchParams(location.search), q=(sp.get('q')||'').toLowerCase();
      if(/pasillo/.test(q)){ sp.delete('q'); var r=sp.toString(); location.replace('/alfombras/pasillos/'+(r?'?'+r:'')); return; }
    }
  }catch(e){}

  var css=document.createElement('style');
  css.textContent=
  ".fin-faq{margin:8px 0 28px;font-family:'Instrument Sans',sans-serif;color:#3F3D38}"+
  ".fin-faq h2{font:700 22px/1.2 'Instrument Sans',sans-serif;color:"+OL+";margin:0 0 12px}"+
  ".fin-faq details{border-top:1px solid #dcdcd0}.fin-faq details:last-of-type{border-bottom:1px solid #dcdcd0}"+
  ".fin-faq summary{list-style:none;cursor:pointer;padding:14px 32px 14px 0;position:relative;font:600 16px/1.35 'Instrument Sans',sans-serif;color:#3F3D38}"+
  ".fin-faq summary::-webkit-details-marker{display:none}"+
  ".fin-faq summary:after{content:'+';position:absolute;right:4px;top:10px;font:400 24px/1 'Instrument Sans',sans-serif;color:"+OL+"}"+
  ".fin-faq details[open] summary:after{content:'\\2212'}"+
  ".fin-faq .fin-faq-a{padding:0 0 16px;font-size:15px;line-height:1.55;color:#4A4848}"+
  ".fin-faq .fin-faq-a strong{font-weight:700;color:"+OL+"}"+
  ".fin-faq .fin-faq-a a{color:"+OL+";text-decoration:underline}"+
  ".fin-circ{margin:22px auto 14px;padding:0 12px;font-family:'Instrument Sans',sans-serif}"+
  ".fin-circ ul{display:flex;gap:22px;justify-content:center;list-style:none;margin:0;padding:4px 2px 8px;overflow-x:auto;scrollbar-width:none}"+
  ".fin-circ ul::-webkit-scrollbar{display:none}"+
  ".fin-circ li{flex:0 0 auto;text-align:center;width:104px}"+
  ".fin-circ a{display:block;text-decoration:none;color:#3F3D38}"+
  ".fin-circ img{width:96px;height:96px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 8px;border:1px solid #d6d6cc;transition:transform .2s}"+
  ".fin-circ a:hover img{transform:scale(1.05)}"+
  ".fin-circ span{display:block;font:600 13px/1.2 'Instrument Sans',sans-serif;text-transform:uppercase;letter-spacing:.02em}"+
  "@media(max-width:767px){.fin-circ ul{justify-content:flex-start;gap:14px}.fin-circ li{width:84px}.fin-circ img{width:76px;height:76px}.fin-circ span{font-size:11.5px}}";
  document.head.appendChild(css);

  function img(f){return 'https://acdn-us.mitiendanube.com/stores/001/006/862/products/'+f+'-480-0.webp';}

  /* 2) Circulos de categorias en la home, entre el banner principal y el primer carrusel */
  var CATS=[
    ['Nuevas','/preventa/','store_5519_wyge1yw6xf539wevmo3l_1793549475-f5c3603ee7cafb8ed917935496859624'],
    ['Lavables','/alfombras/lavables/','alfombra-maite-pelo-largo-ambiente-36df45dd4730cd3e6317957409273746'],
    ['Yute y sisal','/alfombras/a-medida/yute-y-sisal-a-medida/','cb3a7d81-cebb-4042-ab44-a1a576fe2cdb-a0e5c94902ae69d85917915718144172'],
    ['Interior y exterior','/alfombras/sinteticas-interior-y-exterior-de-india/','store_5519_v9egckz7gk7by7dvnqlb_1793549478-33ba738b74e5dbfb8017935496810360'],
    ['Persas','/alfombras/persas/','store_5519_cbajw0oy5c2oz2gt5ogk_1793549493-e50c233cf59f7b406617935497247613'],
    ['Pasillos','/alfombras/pasillos/','img_0269-5c6f95e7aef96f633417643375367667'],
    ['Lana','/alfombras/lana-de-india/','alfombra-kaia-lana-yute-ambiente-67da36c4036933ffa117957408589645'],
    ['Ofertas','/hasta-50-off/','store_5519_rhzrsj4uqnnce9xmdldh_1795933759-022eb79c75fe0601d017959340378138']
  ];
  function circles(){
    if(!document.body.classList.contains('template-home'))return true;
    if(document.querySelector('.fin-circ'))return true;
    var s=document.querySelector('section[data-store="home-slider"],[data-store="home-slider"]');
    if(!s)return false;
    var h='<nav class="fin-circ" aria-label="Categorías de alfombras"><ul>';
    for(var i=0;i<CATS.length;i++){var c=CATS[i];h+='<li><a href="'+c[1]+'"><img src="'+img(c[2])+'" alt="Alfombras '+c[0].toLowerCase()+' - Finia Home" loading="lazy" width="96" height="96"><span>'+c[0]+'</span></a></li>';}
    h+='</ul></nav>';
    s.insertAdjacentHTML('afterend',h);return true;
  }

  /* 3) Preguntas frecuentes en la ficha (texto real + datos estructurados FAQPage) */
  function faq(){
    if(!document.body.classList.contains('template-product'))return true;
    if(document.querySelector('.fin-faq'))return true;
    var uc=document.querySelector('[data-store^="product-description"] .user-content')||document.querySelector('.user-content');
    var h1=document.querySelector('h1');
    if(!uc||!h1)return false;
    var name=h1.innerText.toUpperCase(), bc=((document.querySelector('.breadcrumbs, .breadcrumb')||{}).innerText||'').toUpperCase();
    if(/MANTA|TEXTILES/.test(name+' '+bc))return true;
    var txt=uc.innerText.toLowerCase(), pedido=/A PEDIDO/.test(name);
    var mat=/sisal/.test(name)?'sisal':/yute/.test(name)?'yute':/PERSA (TIKA|TAVI)\b/.test(name)?'algpol':/sint[eé]tica|polipropileno|poli[eé]ster|\bpet\b/.test(txt)?'sint':/lana/.test(txt)?'lana':'otro';
    var pm=txt.match(/producci[oó]n[^.\n]{0,25}?((?:aproximadamente |entre )?\d{1,2}(?:\s*(?:a|y|-)\s*\d{1,2})?\s*d[ií]as(?: h[aá]biles)?)/);
    var plazo=pm?pm[1]:'entre 20 y 30 días';
    var anti=pedido?', y trae antideslizante incorporado: no se mueve ni se arruga':'';
    var WA='<a href="https://wa.me/5491125860702" target="_blank" rel="noopener">WhatsApp</a>';
    var Q=[];
    Q.push(['¿Tiene cambio o devolución?','<strong>Sí, tenés cambio o devolución sin cargo y sin moverte de tu casa.</strong> <strong>Andreani la retira en tu puerta</strong>, no hace falta ir a ninguna sucursal. Tenés <strong>10 días corridos</strong> desde que la recibís, por única vez, sin uso y en su empaque. Para pedirlo, escribinos a <strong>info@finiahome.com.ar</strong> con el asunto «Cambio» o «Devolución» y tu número de pedido. Más info en la <a href="/politica-de-cambios/">política de cambios</a>.']);
    Q.push(['¿Cuánto tarda en llegar?', pedido
      ? 'La hacemos a pedido para vos: la producción lleva '+plazo+' y después la enviamos gratis a todo el país. Cuando sale, te llega por mail el número de seguimiento.'
      : 'Está lista para enviar: la despachamos esa semana o la siguiente, con envío gratis a todo el país. Cuando sale, te llega por mail el número de seguimiento.']);
    Q.push(['¿Cómo sé qué medida necesito?','Mirá la <a href="/guia-de-medidas/">guía de medidas</a> por ambiente o usá el <a href="/probador-virtual/">probador de medidas</a>. Si tenés dudas, mandanos por '+WA+' una foto del espacio con las medidas y te asesoramos sin costo.']);
    var limp={
      sisal:'El sisal es de muy bajo mantenimiento: alcanza con aspirarla de vez en cuando, sin cepillo y con succión suave. Si se mancha, absorbé enseguida con un paño seco y limpiá solo esa zona con una esponja apenas húmeda y jabón neutro. No va al lavarropas.',
      yute:'Alcanza con aspirarla de vez en cuando, sin cepillo y con succión suave. Si se mancha, absorbé enseguida con un paño seco y limpiá solo esa zona con una esponja apenas húmeda y jabón neutro. Conviene mojarla lo menos posible y no va al lavarropas.',
      algpol:'Es de algodón y poliéster y se puede lavar en lavadero o en lavarropas, según la medida, con agua fría y jabón neutro. Secala a la sombra. Para el día a día, alcanza con aspirarla de vez en cuando, sin cepillo y con succión suave.',
      sint:'Es sintética y muy fácil de limpiar. En la descripción tenés cómo lavarla y en <a href="/mantenimiento-y-limpieza-de-alfombras/">Mantenimiento y limpieza</a> está la guía completa.',
      lana:'Alcanza con aspirarla de vez en cuando, sin cepillo y con succión suave. Si se mancha, absorbé enseguida con un paño seco y limpiá esa zona con agua y jabón neutro dando golpecitos. Para una limpieza profunda, un servicio profesional.',
      otro:'En la descripción tenés cómo cuidarla y en <a href="/mantenimiento-y-limpieza-de-alfombras/">Mantenimiento y limpieza</a> está la guía completa.'
    };
    Q.push(['¿Cómo se limpia?',limp[mat]]);
    var chicos={
      sisal:'Sí. El sisal es firme y muy resistente, ideal para lugares de mucho tránsito'+anti+'. Si hay algún accidente, absorbelo enseguida, porque es una fibra natural que no conviene mojar.',
      yute:'Sí, con un cuidado: el yute es suave y resistente'+anti+'. Conviene cuidarlo del roce constante (por ejemplo, de las sillas) y absorber enseguida cualquier accidente.',
      algpol:'Sí. Es una gran opción si hay chicos y mascotas: es suave al tacto y se puede lavar en lavadero o en lavarropas, según la medida.',
      sint:'Sí. Es ideal para espacios de mucho uso y casas con chicos y mascotas: no retiene polvo y es muy fácil de limpiar.',
      lana:'Es suave y cálida, ideal para donde se camina descalzo. Para lugares de mucho uso o con mascotas que rasquen, te asesoramos por '+WA+' para elegir la mejor opción.',
      otro:'Escribinos por '+WA+' contándonos cómo es tu casa y te recomendamos la mejor opción.'
    };
    Q.push(['¿Sirve si tengo chicos o mascotas?',chicos[mat]]);
    Q.push(['¿Cómo puedo pagar?','Con tarjeta en hasta 6 cuotas sin interés, o con 20% de descuento pagando por transferencia o depósito. El envío es gratis a todo el país.']);
    if(pedido) Q.push(['¿La pueden hacer en otra medida?','Sí: además de las medidas de la lista, la hacemos a medida en el tamaño que necesites. Escribinos por '+WA+' y te pasamos el precio.']);
    var h='<div class="fin-faq"><h2>Preguntas frecuentes</h2>';
    for(var i=0;i<Q.length;i++)h+='<details><summary>'+Q[i][0]+'</summary><div class="fin-faq-a">'+Q[i][1]+'</div></details>';
    h+='</div>';
    var dw=uc.closest('[data-store^="product-description"]'),tit=dw&&[].filter.call(dw.children,function(e){return /^\s*Descripci[oó]n\s*$/i.test(e.textContent);})[0];(tit||uc).insertAdjacentHTML('beforebegin',h);
    try{var ld={'@context':'https://schema.org','@type':'FAQPage','mainEntity':Q.map(function(q){var d=document.createElement('div');d.innerHTML=q[1];return {'@type':'Question','name':q[0],'acceptedAnswer':{'@type':'Answer','text':d.textContent}};})};
      var sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);}catch(e){}
    return true;
  }

  var n=0;(function tick(){var a=circles(),b=faq();if(!(a&&b)&&++n<40)setTimeout(tick,250);})();
})();
