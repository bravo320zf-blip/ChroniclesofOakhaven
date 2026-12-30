// Run after the ranged migration. Item IDs stay stable across saves and renames.
(function (O) {
  const catalog = {
    aegis: `aegis_bastion amber_aegis bq_halicix_frost_scale bq_rhydaas_adamantium_aegis
      bq_hallowhall_rose_aegis`,
    ampoule: `bq_last_gasp_ampoule`,
    amulet: `sunfire_amulet vom_amulet_sustaining vom_amulet_oracle vom_fab_healers_hand bq_lindwurm_amulet
      bq_legora_company_amulet bq_arakiel_fallen_amulet`,
    anchor: `vom_anchor_striking`,
    ankh: `vom_ankh_aten`,
    astrolabe: `bq_chaos_moon_astrolabe`,
    axe: `crystal_pickaxe vom_axe_ancients vom_candied_axe vom_chieftains_axe vom_mountain_hewer
      vom_ravagers_axe vom_reef_splitter vom_fab_raurricks_axe bk_axe_of_many_strikes bq_coalkell_maul
      bq_red_craw_battleaxe bq_sgavaldyr_venom_axe bq_frosttuft_silver_axe`,
    bagpipes: `vom_bagpipes_battle`,
    band: `vom_brazen_band vom_umbral_band vom_band_iron_thorns bq_imsim_mirage_ring bq_leyla_wind_ring
      bq_ylia_war_crown bq_ilkarayda_vine_band`,
    bandana: `vom_bandana_bravado`,
    banner: `bk_victory_banner`,
    baton: `bq_conductor_ivory_baton bq_virtuoso_tuning_baton`,
    battleaxe: `vom_umbral_chopper`,
    bead: `bk_beads_of_contemplation bq_mountain_lotus_rosary bq_guru_prayer_beads`,
    bell: `bq_hundedel_dragonette_charm`,
    blade: `hunting_blade venomfang_blade heartwood_bowblade dragonfire_blade ul_curate_venom_blade
      nf_silvermoon_blade vom_blackguard_blade vom_glazed_blade vom_temple_guardian_blade vom_dawn_shard
      vom_akaasit_blade vom_blade_petals vom_blade_dervish vom_buzzing_blade vom_chainbreaker_blade
      vom_exsanguinating_blade vom_hexen_blade vom_mordant_blade vom_mutineers_blade vom_riverine_blade
      vom_slimeblade vom_spectral_blade vom_dragonstooth_blade vom_sea_witch_blade vom_dirgeblade
      vom_fab_matched_blades bk_momentblade bq_dagny_warblade bq_whirling_edge bq_solanna_keyblade
      bq_king_silver_blade bq_skyreach_frost_greatsword bq_pale_rose_rapier bq_incot_vengeance_blade
      bq_magra_obsidian_fang bq_illyria_edjet_blade bq_moon_poet_keyblade bq_quolo_sea_witch_blade
      bq_longest_shadow_blade`,
    book: `vom_book_ebon_tides vom_book_eibon vom_fab_wanderers_book`,
    boots: `shadow_boots vom_boots_solid_footing vom_windwalker_boots vom_boots_pouncing vom_boots_grandmother
      vom_boots_swift_striker vom_boots_quaking vom_fab_trickster_boots`,
    bracelet: `bk_bracelet_of_the_fire_tender`,
    bracer: `vom_aurochs_bracers vom_briarthorn_bracers vom_serpentine_bracers vom_radiant_bracers
      vom_fulminar_bracers vom_selkets_bracer vom_fab_bracers_ganis`,
    brand: `bq_surtur_polar_brand`,
    breastplate: `vom_cephalopod_plate vom_fab_battlecaster`,
    brigandine: `mercenary_pauldron vom_crocodile_armor bk_brigandine`,
    brooch: `ul_crimson_crown_pin ul_black_pearl_brooch bq_rose_precog_brooch bq_grandmothers_ember_brooch
      bq_blight_ward_brooch`,
    buckle: `vom_buckle_blasting`,
    buckler: `wooden_shield sun_buckler mithril_buckler vom_void_buckler bk_spiked_buckler bq_dib_wagon_shield
      bq_void_touched_buckler bq_brightsigh_glass_buckler bq_beacon_lens_buckler
      bq_tangleside_thorn_buckler`,
    bulwark: `quartz_bulwark vom_brazen_bulwark`,
    cameo: `bq_sarastra_cameo`,
    candle: `ul_soulflame_candle`,
    cannon: `bk_hand_cannon`,
    cap: `vom_grasping_cap`,
    cape: `vom_cape_targeting vom_eagle_cape`,
    carapace: `vom_rust_monster_shell`,
    censer: `bq_black_goat_censer`,
    cestus: `bk_giantstrike_cestus bk_cestus`,
    chain: `bk_spiked_chain vom_animated_chain vom_wave_chain_mail vom_grave_ward_armor vom_retribution_armor
      vom_fab_assassins_chain bq_everforge_adamantine`,
    chains: `bq_puca_silver_bridle`,
    chakram: `vom_witchs_circle bk_chakram`,
    chalice: `bq_alkava_chalice bq_planetar_fountain_chalice bq_freyja_vine_chalice`,
    charm: `vom_charm_restoration vom_lucky_charm_monkey bk_charm_of_restoration bq_spore_lord_cap
      bq_omar_golden_truffle bq_horn_of_revels_charm bq_sextant_brass_arc bq_amaranth_hearth_charm
      bq_mossbeard_sap_vial bq_bagiennik_marsh_charm bq_charms_of_lada bq_shrine_tree_seed_charm
      bq_white_worg_fang_charm`,
    chime: `bq_clockwork_chime bq_indigo_star_chime bq_singing_tree_chime`,
    circlet: `crown_of_thorns nf_circlet_last_light vom_circlet_persuasion bk_circlet_of_holly
      bq_melgros_vault_circlet bq_bramble_king_circlet`,
    clasp: `bq_night_messenger_pin bq_unhatched_bone_amulet`,
    cleaver: `runeforged_axe nf_krampus_cleaver bq_lenny_planar_cleaver`,
    cloak: `travel_cloak scout_cloak ul_luminescent_cloak vom_blue_willow_cloak vom_cloak_petals
      vom_cloak_sails vom_cloak_bearfolk vom_cloak_eel vom_gliding_cloak vom_clockwork_spider_clk
      vom_leonino_wings vom_voidskin_cloak vom_whispering_cloak bk_cloak_of_tentacles bq_rathsys_cloak
      bq_spyglass_noir_cloak bq_crimson_hood_cloak bq_fjellgard_frost_cloak bq_grizzlehide_cloak`,
    clock: `vom_chronomancer_clock`,
    club: `ul_derro_aklys ul_impact_club vom_masher_basher vom_rowdys_club vom_ruby_crusher`,
    coat: `sea_coat keepers_oilskin pirate_king_coat vom_scouts_coat vom_vengeful_coat
      bk_knight_sergeant_s_surcoat`,
    codex: `bq_qezzit_air_codex`,
    coin: `lucky_coin bq_kolchak_master_coin`,
    compass: `bq_roshgazi_compass bq_fifth_corner_compass bq_silver_slipper_compass bq_queens_desire_compass`,
    core: `bq_crucible_fabricator_core`,
    crest: `bq_sun_king_radiant_crest`,
    crook: `vom_stygian_crook vom_crook_flock`,
    crossbow: `bq_twelve_goats_crossbow`,
    crown: `vom_lupine_crown vom_crown_pharaoh bq_worm_king_nexus_crown bq_spider_crone_ivy_crown`,
    cudgel: `novice_cudgel vom_knockabout_billet vom_humble_cudgel`,
    cuirass: `vom_slick_cuirass bq_hellshot_shard_plate`,
    cutlass: `cutlass_tides stormglass_blade bq_inheritor_cutlass bq_pallon_pious_cutlass`,
    dagger: `steel_dagger serpent_fang_kris ul_onyx_fang_dagger nf_spry_eyes_dirk nf_murian_grim_dagger
      nf_leliam_grim_dagger vom_dirk_daring vom_black_white_daggers vom_constant_dagger
      vom_barbed_devil_dagger vom_kyshaarths_fang vom_stinger_dagger vom_asps_kiss
      bk_ninefold_swarmdagger bk_katar bq_nightreaver_fang bq_scorpion_prince_dagger
      bq_tymande_venom_dagger bq_feaster_carving_twin bk_parrying_dagger`,
    decanter: `bq_leeward_endless_flask`,
    diadem: `vom_fab_uthariel_diadem bq_flaying_star_diadem bq_lamassu_golden_diadem bq_river_king_crown`,
    drum: `vom_stolen_thunder`,
    enchanted: `vom_armor_spite vom_encouraging_armor vom_bloodprice_armor`,
    escutcheon: `vom_grim_escutcheon`,
    eyepatch: `vom_lucky_eyepatch`,
    fan: `bk_war_fan`,
    feather: `vom_firebird_feather`,
    feet: `vom_scorpion_feet`,
    figurine: `vom_fab_oak_heart`,
    flail: `vom_shepherds_flail`,
    flask: `bq_caravan_water_flask bq_efreeti_monkey_flask bq_alchemy_river_flask`,
    focus: `nf_lunar_blessing_orb bq_anax_star_scroll_case bq_pol_radiant_brush`,
    gambeson: `bk_gambeson`,
    garments: `vom_garments_winter_knt`,
    gauntlet: `bq_clockwork_pugilist_knuckles bk_paired_gauntlets_of_striking bq_kaple_oxide_gauntlets
      aether_gauntlet vom_clockwork_gauntlet vom_stonechewer_gaunt vom_gauntlet_iron_sphere
      vom_fab_arcane_fist`,
    glaive: `vom_fab_markums_glaive bq_menalcas_sea_glaive bq_rustspike_glaive`,
    gloves: `bk_fletcher_s_retort_gloves vom_gloves_walking_shade`,
    greataxe: `vom_labyrs_raging_bull`,
    greatsword: `sunfire_blade baron_greatsword soulreaver_claymore prism_greatsword ul_paragon_rot_blade
      bq_fleshwarper_storm_blade`,
    grimoire: `apprentice_tome nf_mirgan_grimoire`,
    halberd: `frostbite_halberd ravencrest_halberd bq_thoulous_iron_spear`,
    hammer: `ul_thunderbolt_hammer nf_vanisia_hammer vom_hammer_throwing vom_forgefire_hammer
      vom_fab_kelgrors_hammer bq_gorgo_artisan_hammer bq_lost_forge_tongs`,
    harp: `bq_umbral_soul_harp`,
    hat: `vom_hat_mental_acuity`,
    headdress: `vom_headdress_majesty`,
    helm: `bq_tempest_winged_helm bq_fellforged_helm vom_burning_skull vom_fab_helm_velamish`,
    hide: `vom_armor_leaf vom_badger_hide vom_swarmfoe_suit vom_brawn_armor vom_troll_skin_armor
      vom_blood_soaked_hide vom_white_ape_hide vom_fab_red_bulette`,
    holy_tome: `vom_verses_vengeance`,
    hourglass: `bq_oshragora_hourglass`,
    icon: `vom_warding_icon bq_sanctum_obsidian_icon`,
    idol: `bq_grimalkin_idol`,
    javelin: `vom_gale_javelin bk_javelin_of_teleportation`,
    jerkin: `briarweave_mail`,
    khopesh: `bk_khopesh bq_god_king_khopesh`,
    lamellar: `bk_lamellar_armor`,
    lance: `ul_breaker_lance vom_sanguine_lance vom_breaker_lance`,
    lantern: `bq_marblehead_lantern bq_lantern_dragonette bq_pluming_lantern_charm echo_lantern
      vom_alchemical_lantern vom_frostfire_lantern vom_lantern_judgment bq_mikos_marsh_lantern
      bq_seven_steeds_lantern bq_blot_soul_lantern bq_memoria_lantern bq_ghost_light_lantern`,
    leather: `leather_armor shadow_vestments vom_sand_suit`,
    lens: `bq_sanvi_lens bq_time_construct_gear bq_kovac_soul_lens bq_uvalius_optic_lens
      bq_wrackwater_beacon_lens`,
    libram: `vom_radiant_libram`,
    locket: `vom_locket_dragon_vit bq_lethe_memory_locket`,
    longsword: `iron_sword ul_swordbreaker_blade`,
    mace: `blessed_mace solaris_mace vom_anointing_mace vom_clockwork_mace vom_bonebreaker_mace`,
    mail: `chainmail ul_worm_carapace_mail vom_agile_armor vom_mail_sword_master vom_larkmail vom_fountmail
      bq_zmey_triple_scale_mail bq_mammon_coin_mail`,
    mantle: `velvet_mantle ashen_cloak ul_sicarius_silk vom_mantle_blood_veng vom_magma_mantle vom_mantle_lion
      vom_mantle_void vom_tenebrous_mantle bk_argent_mantle bq_starkfeather_cloak bq_vaine_shadow_mantle
      bq_cherufe_magma_mantle bq_tumultuous_dark_mantle bq_lesharrkk_feather_cloak
      bq_proudheart_wool_cloak bq_yhandoulx_talon_cloak bq_dark_aerie_wingcloak bq_witchwillow_cloak
      bq_birch_queen_mantle`,
    mask: `vom_justicars_mask vom_oni_mask bq_rotten_king_mask bq_maestro_whisper_mask bq_nazvaza_mask`,
    maul: `ul_charnel_maul bq_espolmar_basalt_maul`,
    medal: `vom_medal_valor`,
    medallion: `vom_corpsehunter_med bq_sun_god_thurible`,
    mirror: `vom_mirrored_armor bq_dusk_queen_mirror_shard`,
    monocle: `chronos_monocle`,
    morningstar: `vom_manticores_tail`,
    necklace: `nf_baurjien_necklace`,
    orb: `ul_wytchlight_focus vom_bituminous_orb vom_fab_blood_moon_orb`,
    padded: `vom_armor_cushioning`,
    pearl: `bq_rusalka_pearls bq_celeste_pearl_chalice`,
    pendant: `winterheart_pendant ul_ruby_rivener_set vom_clockwork_pendant bq_calling_cat_charm
      bq_womford_tear_pendant bq_catamount_claw_charm`,
    phial: `bq_starlight_sealant_charm`,
    pick: `ul_impaling_pick vom_pick_ice_breaking bq_thyrdun_miner_pick`,
    pin: `bq_selket_stinger_pin`,
    plate: `dwarven_plate regent_plate elder_scale_plate ul_ellsmark_plate ul_ashkreigel_plate
      nf_erven_truth_plate vom_muffled_armor vom_commanders_plate vom_hellfire_armor vom_armor_ngobou
      vom_living_juggernaut vom_meteoric_plate vom_undine_plate vom_witch_hunter_armor
      vom_fellforged_armor vom_smoking_plate vom_fab_blood_spike vom_fab_champions_plate
      vom_fab_mage_hunter vom_fab_sacred_mtn vom_fab_vrithmytrix bq_ssileficus_carapace_plate
      bq_colossus_heart_plate`,
    polearm: `vom_standard_divinity vom_wolf_brush bk_bec_de_corbin`,
    prism: `bq_monolith_crystal_lens bq_crystal_heart_prism bq_lurinax_ocular_charm bq_crystalline_prism_core
      bq_phase_prism_amulet bq_horizon_glass_lens bq_spelldrinker_prism bq_maedera_chimeric_focus`,
    rapier: `vom_moonsteel_weapon bq_arborstone_silver_blade`,
    razor: `vom_vile_razor bq_quickling_razor_dagger`,
    relic: `vom_rain_of_chaos bk_phase_arrow bk_shattershot_arrow`,
    ribbon: `bq_bastet_ribbon_charm`,
    ring: `ring_vitality ring_arcana warding_signet vom_ring_shadows vom_ring_small_mercies
      vom_clockwork_rogue_ring vom_deaths_mirror vom_recondite_shield vom_ring_arcane_adj
      vom_ring_bravado vom_ring_dragons_disc vom_ring_hoarded_life vom_ring_lights_comfort
      vom_rowdys_ring vom_ring_imperious vom_ring_frost_knight vom_ring_groves_guard vom_ring_jarl
      vom_ring_water_dancer vom_ring_ursa vom_shimmer_ring vom_wolfbite_ring vom_kraken_clutch_ring
      vom_ring_sealing vom_ring_spell_neg_blk vom_voidwalker_ring vom_earrings_storm_oyster
      vom_fab_wolfs_howl bq_qalqat_free_ring bq_dwarven_ring_mage_band bq_sovereign_circle_ring
      bq_slatelight_ring bq_riverbend_pearl_ring bq_chaos_portal_ring`,
    robe: `scholar_robes`,
    robes: `bq_adelind_holy_robes`,
    rod: `astral_rod vom_consuming_rod vom_rod_disciplinarian vom_ghoulbane_rod vom_howling_rod
      vom_rod_blade_bending vom_rod_thorns vom_lightning_rod vom_rod_ghastly_might vom_rod_wastes
      bk_elk_horn_rod bq_migo_neural_rod bq_godking_star_rod bq_tiberesh_hooked_rod
      bq_mharoti_discipline_rod vom_eldritch_rod vom_rod_icicles vom_rod_swarming_skulls
      vom_rod_sanguine_mastery vom_rod_infernal`,
    saber: `bq_xazagra_hell_blade bq_trombei_smuggler_blade`,
    sabre: `elven_sabre bq_ethereal_fang_blade`,
    sandals: `vom_sandals_desert bk_serpentine_sandals`,
    sapphire: `bq_void_star_sapphire`,
    sash: `bk_medic_s_sash`,
    scale: `scales_of_sseth cinderhide_vest vom_primordial_scale vom_serpents_scales vom_gorgon_scale
      bq_gonderif_mithral_mail bq_chaos_drake_scale_mail`,
    scarab: `vom_scarab_rebirth bq_xulthas_obsidian_scarab`,
    scepter: `bq_enoki_spore_scepter bq_bleakspire_scepter vom_fab_sovereign_scepter`,
    scimitar: `nf_arkea_scimitar vom_scimitar_desert vom_valkyries_bite vom_fab_scorpion_sting bq_cruor_scimitar`,
    scythe: `bk_war_scythe`,
    sextant: `bq_celestial_sextant`,
    shard: `phylactery_shard bq_obelisk_rune_charm bq_returner_beacon_shard`,
    shield: `steel_shield vom_crusader_shield vom_shield_fallen vom_grasping_shield vom_spearbiter
      vom_goblin_shield vom_shield_missile_rev vom_tarian_ddraig vom_zephyr_shield vom_fab_fire_shield
      vom_fab_golden_griffon bk_tower_shield bq_springwell_aegis bq_obsidian_grove_mirror`,
    shortsword: `bq_borgandy_signet_blade`,
    shroud: `nf_amelera_mantle bq_shroud_of_tiberesh bq_gravebinder_shroud bq_aganatha_shroud`,
    sickle: `vom_sickle_thorns bk_sickle_of_thorns bq_sycamore_golden_sickle`,
    signet: `signet_of_cinders ul_ebon_star_signet nf_blood_moon_ring vom_signet_magister bq_orb_of_rule_shard
      bq_krakova_royal_signet bq_gellert_void_grimoire bq_konrad_soul_signet bq_sianis_rune_signet
      bq_aldous_black_hammer_signet`,
    skull: `vom_baba_yaga_skull vom_fab_grinning_skull`,
    slippers: `vom_slippers_cat`,
    spear: `drakefang_spear vom_pestilent_spear vom_serpents_tooth vom_blooddrinker_spear vom_spear_north
      vom_spear_stilled_heart bq_horseshoe_oasis_spear bq_fluttering_bridge_spear`,
    splint: `vom_steadfast_splint`,
    spurs: `bq_lunar_knight_spurs`,
    spyglass: `bq_lonely_cove_spyglass`,
    staff: `runed_staff ember_staff witchwood_staff ul_augrimm_pact_staff vom_root_world_tree
      vom_soldras_staff vom_staff_channeling vom_staff_lantern_bearer vom_staff_unhatched
      vom_brass_clockwork_staff vom_seelie_staff vom_serpent_staff vom_spider_staff vom_staff_feathers
      vom_staff_giantkin vom_staff_spores vom_staff_armada vom_staff_artisan vom_unseelie_staff
      vom_crystal_staff vom_rowan_staff vom_staff_camazotz vom_staff_desolation vom_staff_dissolution
      vom_staff_fate vom_staff_ice_fire vom_staff_midnight vom_staff_four_winds vom_staff_scion
      vom_staff_treant vom_staff_white_necro vom_stone_staff vom_staff_lu_po vom_staff_parzelon
      vom_staff_peaks vom_staff_winter_ice vom_stonedrift_staff vom_umbral_staff bk_rowan_staff
      bq_raganni_prism_staff bq_narosain_underworld_staff bq_black_river_oar_staff
      bq_tangled_python_staff bq_mossbeard_heartwood_staff`,
    steel: `vom_armor_warding_1 vom_chillblain_armor`,
    stiletto: `vom_lockbreaker bq_twisted_claw_stiletto`,
    stone: `vom_arcanaphage_stone vom_ioun_emerald vom_ioun_granite bk_deepstone_cestus bk_pouch_of_runestones
      bk_stasis_stone bq_big_briar_trollstone bq_everstrife_portal_key bq_hellfire_horseshoe_charm`,
    sword: `fine_steel_blade silver_rapier nf_oversea_longsword vom_sword_fallen_saints vom_iceblink
      vom_leaf_bladed_sword vom_sword_volsung vom_fab_cailebryn bk_estoc bk_bastard_sword
      bq_briar_king_blade`,
    talisman: `bog_hag_talisman vom_talisman_snow_queen bq_belches_rime_horn bq_cikavak_feather_charm`,
    tankard: `bq_clurichaun_lucky_tankard`,
    tent: `bk_campaign_field_tent`,
    tiara: `nf_tatzelwurm_tiara`,
    timepiece: `vom_timeworn_timepiece`,
    token: `bq_charun_oar_charm`,
    torc: `vom_torc_comet`,
    torque: `bq_spear_maiden_aegis`,
    totem: `bq_urshaka_light_totem bq_bukofa_jade_totem`,
    trident: `abyssal_trident vom_trident_vortex bq_deep_ones_trident bq_troutscales_trident`,
    trinket: `heart_of_ignaroth vom_clockwork_hand vom_eye_of_horus vom_plumb_elements vom_commanders_visage
      vom_eyes_outer_dark vom_hair_pick_protection vom_monkeys_paw vom_eye_golden_god vom_phoenix_ember
      bk_chain_cilice bk_esquire_s_rowels bk_moon_through_the_trees bk_ward_against_wild_appetites
      bk_nithing_pole bq_grimalkin_eye bq_thunderer_spark_orb bq_coral_knitting_needles
      bq_shadow_drake_diadem bq_freejus_ember_orb bq_bruffa_frost_pendant bq_nargoth_void_seal
      bq_gaoler_iron_keys bq_spiders_eye_emerald bq_mercy_iron_nimbus bq_royal_amber_comb
      bq_heart_of_derende_amulet bq_green_sanctum_bloom bq_deep_king_sovereign_crown
      bq_nefertari_date_pouch`,
    vessel: `nf_alchemy_jug_relic`,
    vestment: `vom_bleak_shinobi`,
    vial: `bq_hommal_botanical_vial`,
    visor: `ul_ghost_knight_helm bq_ocras_chrono_lens`,
    wand: `vom_glass_wand_leng bq_hurkl_fire_wand bq_derende_finger_twig vom_ashwood_wand vom_hazelwood_wand
      vom_oakwood_wand vom_wand_flame_control vom_devils_barb vom_blacktooth bq_nichenevin_spark_wand`,
    waraxe: `dwarven_waraxe`,
    warhammer: `bq_splitsoul_warhammer`,
    whip: `ul_radka_sanguine_whip vom_whip_fangs vom_searing_whip vom_bone_whip vom_whip_blue_wyrm`,
    whistle: `bq_millard_beast_whistle`,
    wraps: `bk_soulbound_wraps vom_swolbold_wraps vom_elemental_wraps`,
    wrench: `bq_puffing_bridge_wrench`,
  };

  // The first tag is the specific item type. Additional tags are rules it satisfies.
  const families = {
    shield: ['buckler','aegis','bulwark','escutcheon','holy_tome'],
    tome: ['holy_tome','grimoire','codex','libram','book'],
    focus: ['tome','orb','wand','rod','scepter','lantern','candle','chalice','censer','prism','ankh','skull','lens'],
    sword: ['greatsword','longsword','shortsword','rapier','scimitar','cutlass','sabre','saber','khopesh'],
    dagger: ['stiletto','knife'],
    axe: ['battleaxe','greataxe','waraxe'],
    hammer: ['maul','warhammer'],
    polearm: ['halberd','glaive','spear','lance','pike','trident'],
    instrument: ['drum','bagpipes','harp'],
    ring: ['signet','band'],
    staff: ['crook'],
    mail: ['chain'],
    robe: ['vestment','robes']
  };
  function classify(item, subtype) {
    const tags = [subtype];
    for (const [family, members] of Object.entries(families)) {
      if (tags.some(tag => members.includes(tag))) tags.push(family);
    }
    item.subtype = subtype;
    item.subtypes = tags;
  }
  for (const [type, ids] of Object.entries(catalog)) {
    for (const id of ids.split(/\s+/)) {
      if (O.items[id]) classify(O.items[id], type);
    }
  }
  for (const item of Object.values(O.items)) {
    if (item.type === 'ranged') classify(item, item.family);
  }
  // Ignore stale or mismatched slots without deleting anything from a saved inventory.
  O.equippedIds = (actor, db = O.items) => Object.entries(actor?.equipment || {})
    .filter(([slot, id]) => id && db?.[id]?.type === slot && db[id].subtype)
    .map(([, id]) => id);
  // Only equipment stacks diminish. Race, subclass and heroic bonuses stay additive.
  O.bossGearBonus = raw => Math.min(raw,12) + Math.ceil(Math.max(0,raw-12)/2);
  O.hasEquipmentType = (item, type) => item?.subtypes?.includes(type) ?? false;
})(window.OAKHAVEN);
